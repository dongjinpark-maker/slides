// SPDX-License-Identifier: GPL-2.0
/*
 * trng-demo: 발표용 예시 TRNG 의 플랫폼 드라이버 (QEMU 의 trng-demo 장치 모델용)
 *
 *   0x00 CTRL    [0] START  [1] IE
 *   0x04 STATUS  [n] READY (스펙 v0.3: bit 0, v0.4: bit 4)  [7] ERR
 *   0x08 DATA
 *
 * READY 비트 위치는 부트 파라미터 trng_demo.ready_bit 로 바꿀 수 있다
 * (드라이버를 고쳐 다시 빌드하는 것을 대신한다).
 *
 * 예제 드라이버다. 비차단 읽기, suspend/resume, 오류 뒤의 복구는 다루지 않는다.
 */
#include <linux/bits.h>
#include <linux/completion.h>
#include <linux/hw_random.h>
#include <linux/interrupt.h>
#include <linux/io.h>
#include <linux/mod_devicetable.h>
#include <linux/module.h>
#include <linux/platform_device.h>

#define TRNG_CTRL	0x00
#define  CTRL_START	BIT(0)
#define  CTRL_IE	BIT(1)
#define TRNG_STATUS	0x04
#define  STATUS_ERR	BIT(7)
#define TRNG_DATA	0x08

static unsigned int ready_bit;		/* 스펙 v0.3 */
module_param(ready_bit, uint, 0444);

struct trng_demo {
	struct device *dev;
	void __iomem *base;
	struct completion done;
	struct hwrng rng;
	u32 status;
};

static irqreturn_t trng_demo_irq(int irq, void *p)
{
	struct trng_demo *t = p;

	t->status = readl(t->base + TRNG_STATUS);
	writel(0, t->base + TRNG_CTRL);		/* IE 를 내려 레벨 IRQ 를 끈다 */
	complete(&t->done);
	return IRQ_HANDLED;
}

static int trng_demo_read(struct hwrng *rng, void *buf, size_t max, bool wait)
{
	struct trng_demo *t = container_of(rng, struct trng_demo, rng);
	u32 v;

	if (max < sizeof(v) || !wait)	/* 예제 드라이버: 비차단 읽기는 지원하지 않는다 */
		return 0;

	reinit_completion(&t->done);
	writel(CTRL_START | CTRL_IE, t->base + TRNG_CTRL);
	if (!wait_for_completion_timeout(&t->done, msecs_to_jiffies(100))) {
		dev_err(t->dev, "no IRQ within 100 ms\n");
		return -ETIMEDOUT;
	}
	if (!(t->status & BIT(ready_bit))) {
		dev_err(t->dev, "IRQ came but READY(bit %u) is not set, STATUS=%#x\n",
			ready_bit, t->status);
		return -EIO;
	}
	v = readl(t->base + TRNG_DATA);
	if (readl(t->base + TRNG_STATUS) & STATUS_ERR) {
		dev_err(t->dev, "device reports ERR after DATA read\n");
		return -EIO;
	}
	memcpy(buf, &v, sizeof(v));
	return sizeof(v);
}

static int trng_demo_probe(struct platform_device *pdev)
{
	struct device *dev = &pdev->dev;
	struct trng_demo *t;
	int irq, ret;
	u32 v;

	t = devm_kzalloc(dev, sizeof(*t), GFP_KERNEL);
	if (!t)
		return -ENOMEM;
	t->dev = dev;
	init_completion(&t->done);

	t->base = devm_platform_ioremap_resource(pdev, 0);
	if (IS_ERR(t->base))
		return PTR_ERR(t->base);

	irq = platform_get_irq(pdev, 0);
	if (irq < 0)
		return irq;
	ret = devm_request_irq(dev, irq, trng_demo_irq, 0, dev_name(dev), t);
	if (ret)
		return ret;

	ret = trng_demo_read(&t->rng, &v, sizeof(v), true);	/* 자가 시험 */
	if (ret < 0)
		return dev_err_probe(dev, ret, "self test failed\n");

	t->rng.name = "trng-demo";
	t->rng.read = trng_demo_read;
	ret = devm_hwrng_register(dev, &t->rng);
	if (ret)
		return dev_err_probe(dev, ret, "hwrng register failed\n");
	dev_info(dev, "registered: irq %d, READY bit %u, self-test DATA %#010x\n", irq, ready_bit, v);
	return 0;
}

static const struct of_device_id trng_demo_of_match[] = {
	{ .compatible = "demo,trng" },
	{ }
};
MODULE_DEVICE_TABLE(of, trng_demo_of_match);

static struct platform_driver trng_demo_driver = {
	.probe = trng_demo_probe,
	.driver = {
		.name = "trng_demo",
		.of_match_table = trng_demo_of_match,
	},
};
module_platform_driver(trng_demo_driver);

MODULE_DESCRIPTION("Demo TRNG driver for the QEMU trng-demo device model");
MODULE_LICENSE("GPL");
