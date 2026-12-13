#!/bin/sh
# trng-demo 베어메탈 드라이버 테스트를 네 경우로 돌린다. 종료 코드와 콘솔 출력이 둘 다 기대와 같아야 ok.
#   사용: QEMU=/path/to/qemu-system-aarch64 ./run_trng_tests.sh
# - 가상 시계는 실행한 명령 수로 흐르게 한다(-icount shift=7, 명령 하나에 128ns). START 와 그다음 접근 사이의
#   가상 시간이 호스트의 부하와 무관해지므로, READY(200us) 전에 읽는 드라이버는 실행할 때마다 같은 자리에서 걸린다.
# - 3초 안에 끝나지 않으면 모니터에서 PC 와 STATUS 를 읽어 어디서 멈췄는지 한 줄로 적고(hang_probe.py) 종료 코드 124 로 친다.
# - 기대 출력의 DATA 값은 고정 시드(-seed 7)에서 모델이 내는 값이다. 난수의 품질은 시험하지 않는다.
# 장치 모델의 레지스터 동작(시각, IRQ 선, 리셋)은 qtest_trng.py 가 따로 시험한다.
QEMU=${QEMU:-qemu-system-aarch64}
set -e
aarch64-linux-gnu-gcc -c -o trng.o trng.S
for d in trng_read trng_read_v04 trng_read_nowait; do
  aarch64-linux-gnu-gcc -c -DDRIVER=$d -o t.o test_trng.S
  aarch64-linux-gnu-ld -T link.ld -o test_$d.elf t.o trng.o 2>/dev/null
done
set +e
bad=0
tmp=$(mktemp -d)
t() {  # 이름, 기대 종료 코드, 기대 출력, ELF, QEMU 인자…
  name=$1; want=$2; wout=$3; elf=$4; shift 4
  "$QEMU" -M virt -cpu max -display none -serial stdio -seed 7 -icount shift=7 \
        -semihosting-config enable=on,target=native -monitor unix:$tmp/mon,server=on,wait=off \
        "$@" -kernel $elf > $tmp/out 2>/dev/null &
  pid=$!; n=0
  while kill -0 $pid 2>/dev/null && [ $n -lt 30 ]; do sleep 0.1; n=$((n + 1)); done
  if kill -0 $pid 2>/dev/null; then
    python3 "$(dirname "$0")/hang_probe.py" $tmp/mon $elf >> $tmp/out 2>/dev/null
    kill $pid; wait $pid 2>/dev/null; got=124
  else
    wait $pid; got=$?
  fi
  out=$(cat $tmp/out)
  [ "$got" = "$want" ] && [ "$out" = "$wout" ] && v=ok || { v=UNEXPECTED; bad=1; }
  printf '%-30s exit %-3s (기대 %-3s) %-10s %s\n' "$name" "$got" "$want" "$v" "${out:-(출력 없음)}"
}
t "스펙 v0.3 + 드라이버 v0.3"     0   "PASS 0xf4e71ec6 0x2578082a" test_trng_read.elf
t "스펙 v0.4 + 드라이버 v0.3"     124 "HANG: in trng_read, STATUS=0x00000010" test_trng_read.elf -global trng-demo.ready-bit=4
t "스펙 v0.4 + 드라이버 v0.4"     0   "PASS 0xf4e71ec6 0x2578082a" test_trng_read_v04.elf -global trng-demo.ready-bit=4
t "READY 를 안 기다리는 드라이버" 2   "FAIL: DATA read before READY (STATUS.ERR=1), driver got 0x00000000" test_trng_read_nowait.elf
rm -rf $tmp
exit $bad
