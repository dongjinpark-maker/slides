// trng-demo 드라이버 테스트 (베어메탈, QEMU virt). 드라이버는 trng.S 의 것을 그대로 부른다.
//   드라이버를 두 번 부르고, 돌아올 때마다 STATUS 를 읽어 ERR 가 없고 READY 가 내려갔는지 본다.
//   통과:  "PASS 0x<첫 DATA> 0x<둘째 DATA>" 를 PL011 로 찍고 종료 코드 0.
//   실패:  종료 코드 2 = READY 전에 DATA 를 읽었다(STATUS.ERR). 드라이버가 받은 값도 찍는다.
//          종료 코드 3 = DATA 를 읽은 뒤에도 READY 가 서 있다.
//   드라이버가 READY 를 못 보면 폴링에서 돌아오지 않는다. 바깥의 timeout 이 종료 코드 124 로 끝낸다.
//   DATA 값 자체는 여기서 판정하지 않는다. run_trng_tests.sh 가 고정 시드(-seed 7)의 기대 출력과 비교한다.
//   종료 코드는 세미호스팅 SYS_EXIT_EXTENDED 로 넘긴다: -semihosting-config enable=on,target=native
        .text
        .globl _start
_start:
        ldr     x9, =0x09000000         // PL011 UARTDR
        ldr     x11, =0x090d0000        // trng-demo
        bl      DRIVER                  // trng_read, trng_read_v04, trng_read_nowait. 결과는 w0
        mov     w15, w0
        bl      check                   // 실패하면 돌아오지 않는다
        mov     w14, w15                // 첫 DATA
        bl      DRIVER
        mov     w15, w0
        bl      check
        adr     x1, m_pass
        bl      puts
        mov     w10, w14
        bl      hex8
        adr     x1, m_sep
        bl      puts
        mov     w10, w15                // 둘째 DATA
        bl      hex8
        mov     x2, #0
        b       exit

check:  ldr     w12, [x11, #4]          // 드라이버가 돌아온 뒤의 STATUS
        tbnz    w12, #7, f_err          // ERR: READY 전에 DATA 를 읽었다
        mov     w13, #0x11              // READY(bit 0 또는 4) 가 DATA 읽기 뒤에도 서 있다
        tst     w12, w13
        b.ne    f_rdy
        ret

f_err:  adr     x1, m_err
        bl      puts
        mov     w10, w15                // 그때 드라이버가 받은 값
        bl      hex8
        mov     x2, #2
        b       exit
f_rdy:  adr     x1, m_rdy
        bl      puts
        mov     x2, #3
exit:   mov     w4, #'\n'
        str     w4, [x9]
        adr     x1, blk                 // SYS_EXIT_EXTENDED(ADP_Stopped_ApplicationExit, 종료 코드)
        str     x2, [x1, #8]
        mov     w0, #0x20
        hlt     #0xf000
1:      wfi
        b       1b

puts:   ldrb    w2, [x1], #1
        cbz     w2, 2f
        str     w2, [x9]
        b       puts
2:      ret

hex8:   mov     w3, #28                 // w10 을 16진수 8자리로
3:      lsr     w4, w10, w3
        and     w4, w4, #0xf
        cmp     w4, #10
        add     w5, w4, #'0'
        add     w6, w4, #('a' - 10)
        csel    w4, w5, w6, lt
        str     w4, [x9]
        subs    w3, w3, #4
        b.ge    3b
        ret

m_pass: .asciz  "PASS 0x"
m_sep:  .asciz  " 0x"
m_err:  .asciz  "FAIL: DATA read before READY (STATUS.ERR=1), driver got 0x"
m_rdy:  .asciz  "FAIL: READY still set after DATA read"
        .data
        .balign 8
blk:    .quad   0x20026, 0
