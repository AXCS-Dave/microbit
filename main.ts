// Maqueen v5 - Simple path
// Install Maqueen extension first!

const SPEED = 150
const MS_PER_M = 2000    // calibrate: time for 1 metre
const MS_PER_90 = 500    // calibrate: time for 90° turn

function fd(cm: number) {
    maqueen.motorRun(maqueen.Motors.All, maqueen.Dir.CW, SPEED)
    basic.pause((cm / 100) * MS_PER_M)
    maqueen.motorStop(maqueen.Motors.All)
    basic.pause(150)
}

function lt() {
    maqueen.motorRun(maqueen.Motors.M1, maqueen.Dir.CCW, SPEED)
    maqueen.motorRun(maqueen.Motors.M2, maqueen.Dir.CW, SPEED)
    basic.pause(MS_PER_90)
    maqueen.motorStop(maqueen.Motors.All)
    basic.pause(150)
}

function rt() {
    maqueen.motorRun(maqueen.Motors.M1, maqueen.Dir.CW, SPEED)
    maqueen.motorRun(maqueen.Motors.M2, maqueen.Dir.CCW, SPEED)
    basic.pause(MS_PER_90)
    maqueen.motorStop(maqueen.Motors.All)
    basic.pause(150)
}

// --- Path ---
fd(70)   // forward 70cm
lt()     // left 90°
fd(20)   // forward 20cm
rt()     // right 90°
fd(40)   // forward 40cm
rt()     // right 90°
fd(20)   // forward 20cm
rt()     // right 90°
fd(40)   // forward 40cm
rt()     // right 90°
fd(20)   // forward 20cm
lt()     // left 90°
fd(80)   // forward 80cm