        .text
        .globl _start
_start:
        mov     x0, #0x09000000         // PL011 UART (virt 머신의 UART 주소)
        adr     x1, msg
1:      ldrb    w2, [x1], #1            // 글자 하나 읽기
        cbz     w2, 2f                  // 0이면 끝
        str     w2, [x0]                // UARTDR 에 쓰기 → 장치 모델로
        b       1b
2:      wfi
        b       2b
msg:    .asciz  "Hello, SoC\n"
