/*
 * trng-demo: 발표용 예시 TRNG 장치 모델 (실제 IP 가 아니다)
 *
 * 레지스터 맵
 *   0x00 CTRL    [0]     START  (W)  1 을 쓰면 난수 생성을 시작한다
 *   0x04 STATUS  [n]     READY  (R)  값이 준비되면 1.  스펙 v0.3: n = 0,  v0.4: n = 4
 *   0x08 DATA    [31:0]         (R)  난수. 읽으면 READY 가 내려간다
 *
 * READY 의 비트 위치는 "ready-bit" 프로퍼티로 고른다(스펙 판을 흉내 낸다).
 *   -global trng-demo.ready-bit=4
 *
 * SPDX-License-Identifier: GPL-2.0-or-later
 */
#include "qemu/osdep.h"
#include "hw/core/sysbus.h"
#include "hw/core/qdev-properties.h"
#include "qemu/guest-random.h"
#include "qemu/log.h"
#include "qemu/module.h"

#define TYPE_TRNG_DEMO "trng-demo"
OBJECT_DECLARE_SIMPLE_TYPE(TrngDemoState, TRNG_DEMO)

#define REG_CTRL    0x00
#define REG_STATUS  0x04
#define REG_DATA    0x08
#define CTRL_START  (1u << 0)
#define BUSY_POLLS  3           /* START 뒤 STATUS 를 세 번 읽어야 READY 가 선다 */

struct TrngDemoState {
    SysBusDevice parent_obj;
    MemoryRegion iomem;
    uint8_t ready_bit;          /* 프로퍼티: READY 의 비트 위치 */
    bool started;
    uint32_t countdown;
};

static uint64_t trng_demo_read(void *opaque, hwaddr off, unsigned size)
{
    TrngDemoState *s = opaque;
    uint32_t v = 0;

    switch (off) {
    case REG_STATUS:
        if (s->started && s->countdown > 0) {
            s->countdown--;
        }
        return (s->started && s->countdown == 0) ? (1u << s->ready_bit) : 0;
    case REG_DATA:
        qemu_guest_getrandom_nofail(&v, sizeof(v));
        s->started = false;     /* 읽으면 READY 가 내려간다 */
        return v;
    default:
        qemu_log_mask(LOG_GUEST_ERROR, "trng-demo: bad read 0x%" HWADDR_PRIx "\n", off);
        return 0;
    }
}

static void trng_demo_write(void *opaque, hwaddr off, uint64_t val, unsigned size)
{
    TrngDemoState *s = opaque;

    if (off == REG_CTRL) {
        if (val & CTRL_START) {
            s->started = true;
            s->countdown = BUSY_POLLS;
        }
    } else {
        qemu_log_mask(LOG_GUEST_ERROR, "trng-demo: bad write 0x%" HWADDR_PRIx "\n", off);
    }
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

    s->started = false;
    s->countdown = 0;
}

static void trng_demo_init(Object *obj)
{
    TrngDemoState *s = TRNG_DEMO(obj);

    memory_region_init_io(&s->iomem, obj, &trng_demo_ops, s, TYPE_TRNG_DEMO, 0x1000);
    sysbus_init_mmio(SYS_BUS_DEVICE(obj), &s->iomem);
}

static const Property trng_demo_properties[] = {
    DEFINE_PROP_UINT8("ready-bit", TrngDemoState, ready_bit, 0),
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
