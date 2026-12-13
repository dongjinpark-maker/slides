/*
 * trng-demo 확인용 /init (initramfs 의 유일한 프로그램).
 * 현재 hwrng 이름을 찍고, /dev/hwrng 에서 4바이트를 두 번 읽어 찍은 뒤 전원을 끈다.
 *   aarch64-linux-gnu-gcc -static -O2 -o init init.c
 */
#include <errno.h>
#include <fcntl.h>
#include <stdio.h>
#include <string.h>
#include <unistd.h>
#include <sys/mount.h>
#include <sys/reboot.h>
#include <sys/stat.h>

int main(void)
{
	char name[64] = "?";
	unsigned int v[2];
	int fd, n;

	mount("devtmpfs", "/dev", "devtmpfs", 0, NULL);
	mkdir("/sys", 0755);
	mount("sysfs", "/sys", "sysfs", 0, NULL);

	fd = open("/sys/class/misc/hw_random/rng_current", O_RDONLY);
	if (fd >= 0) {
		n = read(fd, name, sizeof(name) - 1);
		if (n > 0)
			name[n] = 0;
		name[strcspn(name, "\n")] = 0;
		close(fd);
	}
	printf("init: rng_current = %s\n", name);

	fd = open("/dev/hwrng", O_RDONLY);
	if (fd < 0 || read(fd, &v[0], 4) != 4 || read(fd, &v[1], 4) != 4)
		printf("init: /dev/hwrng read failed: %s\n", strerror(errno));
	else
		printf("init: /dev/hwrng read 0x%08x 0x%08x\n", v[0], v[1]);

	fflush(stdout);
	reboot(RB_POWER_OFF);
	return 0;
}
