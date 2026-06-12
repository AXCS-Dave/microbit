// Maqueen v5 - Alpha shape in MakeCode JavaScript
// Total path = 1.2m

// --- Tuning constants ---
const SPEED = 150        // 0-255
const MS_PER_M = 2000    // ms to travel 1 metre (calibrate this!)
const MS_PER_360 = 2000  // ms for full rotation (calibrate this!)

// --- Motor control (Maqueen v5 I2C) ---
function motorRun(leftDir: number, leftSpd: number, rightDir: number, rightSpd: number) {
    let buf = pins.createBuffer(5)
    buf[0] = 0x00
    buf[1] = leftDir
    buf[2] = leftSpd
    buf[3] = rightDir
    buf[4] = rightSpd
    pins.i2cWriteBuffer(0x10, buf)
}

function stop() {
    motorRun(0, 0, 0, 0)
}

function driveForward(metres: number) {
    motorRun(0, SPEED, 0, SPEED)
    basic.pause(metres * MS_PER_M)
    stop()
    basic.pause(100)
}

function turnLeft(degrees: number) {
    motorRun(1, SPEED, 0, SPEED)  // left backward, right forward
    basic.pause((degrees / 360) * MS_PER_360)
    stop()
    basic.pause(100)
}

function turnRight(degrees: number) {
    motorRun(0, SPEED, 1, SPEED)  // left forward, right backward
    basic.pause((degrees / 360) * MS_PER_360)
    stop()
    basic.pause(100)
}

// --- Alpha shape ---
// Part 1: loop (~0.7m, 8 segments of 0.0875m + 45° turn each)
// Part 2: right tail leg (0.25m)
// Part 3: left tail leg (0.25m)
// Total = 1.2m

basic.showArrow(ArrowNames.North)
basic.pause(1000)
basic.clearScreen()

// Loop (circle approximated with 8 steps)
for (let i = 0; i < 8; i++) {
    driveForward(0.0875)
    turnLeft(45)
}

// Reorient for the tail: turn right 45°
turnRight(45)

// Right leg of tail
driveForward(0.25)

// Pivot to draw left leg (120° left = V shape)
turnLeft(120)

// Left leg of tail
driveForward(0.25)

stop()
basic.showIcon(IconNames.Yes)
