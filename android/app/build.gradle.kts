plugins { id("com.android.application") }

android {
    namespace = "com.boonjabby.cricketdarts"
    compileSdk = 36

    defaultConfig {
        applicationId = "com.boonjabby.cricketdarts"
        minSdk = 26
        targetSdk = 36
        versionCode = 1
        versionName = "1.0.0-beta01"
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    buildTypes {
        release {
            isMinifyEnabled = false
        }
    }
}
