/*
 * trng-demo: 발표용 예시 TRNG 장치 모델 (실제 IP 가 아니다)
 *
 * 레지스터 맵
 *   0x00 CTRL    [0]     START  (W)   1 을 쓰면 난수 생성을 시작한다. ERR 도 지운다
 *                [1]     IE     (RW)  1 이면 READY 일 때 IRQ 를 올린다 (레벨)
 *   0x04 STATUS  [n]     READY  (R)   값이 준비되면 1.  스펙 v0.3: n = 0,  v0.4: n = 4
 *                [7]     ERR    (R)   READY 전에 DATA 를 읽으면 1. 다음 START 에서 지워진다
 *   0x08 DATA    [31:0]         (R)   난수. 읽으면 READY 와 IRQ 가 내려간다. READY 전에 읽으면 0
 *
 * READY 는 START 뒤 BUSY_NS 가 지나면 선다(가상 시계).
 * READY 의 비트 위치는 "ready-bit" 프로퍼티로 고른다(스펙 판을 흉내 낸다).
 *   -global trng-demo.ready-bit=4
 * "fault-no-irq" 프로퍼티를 켜면 IRQ 선을 올리지 않는다(오류 주입 시험용).
 *   -global trng-demo.fault-no-irq=on
 *
 * SPDX-License-Identifier: GPL-2.0-or-later
 */
#include "qemu/osdep.h"
#include "hw/core/irq.h"
#include "hw/core/sysbus.h"
#include "hw/core/qdev-properties.h"
#include "qemu/guest-random.h"
#include "qemu/log.h"
#include "qemu/module.h"
#include "qemu/timer.h"

#define TYPE_TRNG_DEMO "trng-demo"
OBJECT_DECLARE_SIMPLE_TYPE(TrngDemoState, TRNG_DEMO)

#define REG_CTRL    0x00
#define REG_STATUS  0x04
#define REG_DATA    0x08
#define CTRL_START  (1u << 0)
#define CTRL_IE     (1u << 1)
#define STATUS_ERR  (1u << 7)
#define BUSY_NS     (200 * 1000)    /* START 에서 READY 까지 200us */

struct TrngDemoState {
    SysBusDevice parent_obj;
    MemoryRegion iomem;
    qemu_irq irq;
    QEMUTimer *timer;
    uint8_t ready_bit;          /* 프로퍼티: READY 의 비트 위치 */
    bool fault_no_irq;          /* 프로퍼티: IRQ 를 올리지 않는다 */
    bool ready;
    bool ie;
    bool err;                   /* READY 전에 DATA 를 읽었다 */
};

static void trng_demo_update_irq(TrngDemoState *s)
{
    qemu_set_irq(s->irq, s->ready && s->ie && !s->fault_no_irq);
}

static void trng_demo_ready(void *opaque)
{
    TrngDemoState *s = opaque;

    s->ready = true;
    trng_demo_update_irq(s);
}

static uint64_t trng_demo_read(void *opaque, hwaddr off, unsigned size)
{
    TrngDemoState *s = opaque;
    uint32_t v = 0;

    switch (off) {
    case REG_CTRL:
        return s->ie ? CTRL_IE : 0;
    case REG_STATUS:
        return (s->ready ? (1u << s->ready_bit) : 0) | (s->err ? STATUS_ERR : 0);
    case REG_DATA:
        if (!s->ready) {
            s->err = true;      /* 준비되기 전의 읽기는 0 을 돌려주고 ERR 를 세운다 */
            return 0;
        }
        qemu_guest_getrandom_nofail(&v, sizeof(v));
        s->ready = false;       /* 읽으면 READY 와 IRQ 가 내려간다 */
        trng_demo_update_irq(s);
        return v;
    default:
        qemu_log_mask(LOG_GUEST_ERROR, "trng-demo: bad read 0x%" HWADDR_PRIx "\n", off);
        return 0;
    }
}

static void trng_demo_write(void *opaque, hwaddr off, uint64_t val, unsigned size)
{
    TrngDemoState *s = opaque;

    if (off != REG_CTRL) {
        qemu_log_mask(LOG_GUEST_ERROR, "trng-demo: bad write 0x%" HWADDR_PRIx "\n", off);
        return;
    }
    s->ie = val & CTRL_IE;
    if (val & CTRL_START) {     /* busy 중의 START 는 처음부터 다시 센다 */
        s->ready = false;
        s->err = false;
        timer_mod(s->timer, qemu_clock_get_ns(QEMU_CLOCK_VIRTUAL) + BUSY_NS);
    }
    trng_demo_update_irq(s);
}

static const MemoryRegionOps trng_demo_ops = {
    .read = trng_demo_read,
    .write = trng_demo_write,
    .endianness = DEVICE_LITTLE_ENDIAN,
    .valid = { .min_access_size = 4, .max_access_size = 4 },
};

static void trng_demo_reset(DeviceState *dev)
{
    TrngDemoState *s = TRNG_DEMO(dev);

    timer_del(s->timer);        /* 리셋이 들어오면 진행 중인 요청은 버린다 */
    s->ready = false;
    s->ie = false;
    s->err = false;
}

static void trng_demo_init(Object *obj)
{
    TrngDemoState *s = TRNG_DEMO(obj);

    memory_region_init_io(&s->iomem, obj, &trng_demo_ops, s, TYPE_TRNG_DEMO, 0x1000);
    sysbus_init_mmio(SYS_BUS_DEVICE(obj), &s->iomem);
    sysbus_init_irq(SYS_BUS_DEVICE(obj), &s->irq);
    s->timer = timer_new_ns(QEMU_CLOCK_VIRTUAL, trng_demo_ready, s);
}

static const Property trng_demo_properties[] = {
    DEFINE_PROP_UINT8("ready-bit", TrngDemoState, ready_bit, 0),
    DEFINE_PROP_BOOL("fault-no-irq", TrngDemoState, fault_no_irq, false),
};

static void trng_demo_class_init(ObjectClass *klass, const void *data)
{
    DeviceClass *dc = DEVICE_CLASS(klass);

    device_class_set_legacy_reset(dc, trng_demo_reset);
    device_class_set_props(dc, trng_demo_properties);
}

static const TypeInfo trng_demo_info = {
    .name          = TYPE_TRNG_DEMO,
    .parent        = TYPE_SYS_BUS_DEVICE,
    .instance_size = sizeof(TrngDemoState),
    .instance_init = trng_demo_init,
    .class_init    = trng_demo_class_init,
};

static void trng_demo_register_types(void)
{
    type_register_static(&trng_demo_info);
}

type_init(trng_demo_register_types)
