        .text
        .globl trng_read
trng_read:
        mov     x0, #0x090d0000         // TRNG base (예시 장치)
        mov     w1, #1
        str     w1, [x0]                // CTRL.START = 1
1:      ldr     w2, [x0, #4]            // STATUS
        tbz     w2, #0, 1b              // READY(bit 0) 를 기다린다
        ldr     w0, [x0, #8]            // DATA
        ret
        .globl trng_read_v04
trng_read_v04:
        mov     x0, #0x090d0000
        mov     w1, #1
        str     w1, [x0]
1:      ldr     w2, [x0, #4]
        tbz     w2, #4, 1b              // v0.4: READY 는 bit 4
        ldr     w0, [x0, #8]
        ret
        .globl trng_read_nowait
trng_read_nowait:                       // 잘못된 드라이버: READY 를 기다리지 않는다
        mov     x0, #0x090d0000
        mov     w1, #1
        str     w1, [x0]
        ldr     w0, [x0, #8]            // 곧바로 DATA
        ret
