#!/bin/sh
# trng-demo 리눅스 드라이버를 네 경우로 부팅한다. 콘솔에 기대한 줄이 모두 있고, 나오면 안 되는 줄이 없고,
# QEMU 가 전원 끄기로 끝나야(종료 코드 0) ok.
#   사용: QEMU=…/qemu-system-aarch64 KERNEL=…/arch/arm64/boot/Image INITRD=…/initramfs.cpio.gz ./run_linux_tests.sh
# initramfs 의 /init (trng_init.c) 은 /dev/hwrng 에서 4바이트를 두 번 읽어 찍고 전원을 끈다.
QEMU=${QEMU:-qemu-system-aarch64}
bad=0
t() {  # 이름, 기대하는 줄 둘(고정 문자열), 나오면 안 되는 줄, 커널 파라미터, QEMU 인자…
  name=$1; want1=$2; want2=$3; deny=$4; karg=$5; shift 5
  out=$(timeout 120 "$QEMU" -M virt -cpu max -smp 2 -m 1G -display none -serial stdio -no-reboot "$@" \
        -kernel "$KERNEL" -initrd "$INITRD" -append "console=ttyAMA0 panic=-1 $karg" 2>/dev/null)
  got=$?
  v=ok
  [ "$got" = 0 ] || v=UNEXPECTED
  printf '%s\n' "$out" | grep -qF "$want1" || v=UNEXPECTED
  printf '%s\n' "$out" | grep -qF "$want2" || v=UNEXPECTED
  printf '%s\n' "$out" | grep -qF "$deny" && v=UNEXPECTED
  [ "$v" = ok ] || bad=1
  printf '== %s: exit %s, %s\n' "$name" "$got" "$v"
  printf '%s\n' "$out" | sed 's/\r$//; s/^\[ *[0-9.]*\] //' | grep -E '^init: |trng_demo'
}
REG="trng_demo 90d0000.trng: registered: irq"
RD="init: /dev/hwrng read 0x"
NORD="init: /dev/hwrng read failed"
t "스펙 v0.3 + 드라이버 v0.3" "$REG" "$RD"   "$NORD" ""
t "스펙 v0.4 + 드라이버 v0.3" "probe with driver trng_demo failed with error -5"   "$NORD" "$REG" ""                      -global trng-demo.ready-bit=4
t "스펙 v0.4 + 드라이버 v0.4" "$REG" "$RD"   "$NORD" "trng_demo.ready_bit=4" -global trng-demo.ready-bit=4
t "오류 주입: IRQ 끊김"        "probe with driver trng_demo failed with error -110" "$NORD" "$REG" ""                      -global trng-demo.fault-no-irq=on
exit $bad
