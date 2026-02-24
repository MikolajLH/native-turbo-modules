package com.turbonativemoduleexample
import com.turbonativemoduleexample.specs.NativeTurboModulesWorkshopsSpec
import android.content.res.Configuration
import android.view.OrientationEventListener
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.WritableArray
import com.facebook.react.bridge.ReadableArray
import com.facebook.react.bridge.WritableNativeArray
import com.facebook.react.bridge.WritableNativeMap
import com.facebook.react.bridge.WritableMap
import com.facebook.react.bridge.ReadableMap
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.Callback


class TurboModulesWorkshopsModule(reactContext: ReactApplicationContext) :
    NativeTurboModulesWorkshopsSpec(reactContext) {
    override fun getName() = NAME

    override fun multiply(a: Double, b: Double): Double {
        return a * b
    }

    override fun passString(s: String): String {
        return "${s.reversed()} from kt"
    }

    override fun passArray(a: ReadableArray): WritableArray {
        val writableArray: WritableArray = WritableNativeArray()

        for (i in 0 until a.size()) {
            if (!a.isNull(i)) {
                val value = a.getDouble(i)
                writableArray.pushDouble(value * value)
            } else {
                writableArray.pushNull()
            }
        }

        return writableArray
    }

    override fun passCustomObject(o: ReadableMap?): WritableMap {
        val writableMap: WritableMap = WritableNativeMap()
        writableMap.putInt("index", o?.getInt("index")?.plus(1) ?: 0)
        writableMap.putString("data", o?.getString("data") + " from kt")
        return writableMap
    }

    override fun getPromise(p: String, promise: Promise) {
        promise.resolve("promised resolved in kt: $p")
        /*
        if(p.length > 0){
            promise.resolve("promised resolved in kt: $p")
        } else {
            promise.reject("")
        }
         */
    }

    override fun passHeavyCalculation(f: Callback?) {
        if(f != null) {
            Thread.sleep(3000)
            val writableMap: WritableMap = WritableNativeMap()
            writableMap.putInt("index", 170)
            writableMap.putString("data", "data kt")
            f("kt string", 37, writableMap)
        }
    }

    override fun doHeavyCalculation(o: ReadableMap, s: String, n: Double): WritableMap {
        Thread.sleep(3000)
        val writableMap: WritableMap = WritableNativeMap()
        writableMap.putInt("index", o.getInt("index") + n.toInt())
        writableMap.putString("data", o.getString("data") + s)
        return writableMap
    }

    override fun getScreenOrientation(): String? {
        val orientation = reactApplicationContext.resources.configuration.orientation

        return when(orientation) {
            Configuration.ORIENTATION_LANDSCAPE -> "horizontal"
            Configuration.ORIENTATION_PORTRAIT -> "vertical"
            else -> null
        }
    }

    private var orientationEventListener: OrientationEventListener =
        object : OrientationEventListener(reactContext.currentActivity) {
            override fun onOrientationChanged(rotation: Int) {
                val orientation = if (rotation % 180 == 0) "vertical" else "horizontal"
                emitOnScreenOrientation(orientation)
            }
        }

    override fun startOrientationChangedSubscription() {
        orientationEventListener.enable()
    }

    override fun stopOrientationChangedSubscription() {
        orientationEventListener.disable()
    }

    companion object {
        const val NAME = "TurboModulesWorkshops"
    }
}