package com.turbonativemoduleexample
import com.facebook.react.bridge.ReactApplicationContext
import com.turbonativemoduleexample.specs.NativeTurboModulesWorkshopsSpec

class TurboModulesWorkshopsModule(reactContext: ReactApplicationContext) :
    NativeTurboModulesWorkshopsSpec(reactContext) {
    override fun getName(): NAME = NAME

    override fun multiply(a: Double, b: Double): Double {
        return a * b
    }

    companion object {
        const val NAME = "TurboModulesWorkshops"
    }
}