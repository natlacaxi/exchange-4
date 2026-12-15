package fr.talco.exchange

import android.net.Uri
import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.browser.customtabs.CustomTabColorSchemeParams
import androidx.browser.trusted.TrustedWebActivityIntentBuilder
import com.google.androidbrowserhelper.trusted.TwaLauncher

/**
 * Lanceur Android (Trusted Web Activity) : ouvre https://natlacaxi.github.io/… en plein écran,
 * sans barre d'adresse, avec l'icône maskable de /icons. Voir android/README.md.
 */
class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val site = Uri.parse(getString(R.string.site_url))           // ex. https://natlacaxi.github.io/TalcoExchange/
        val builder = TrustedWebActivityIntentBuilder(site)
            .setNavigationBarColor(0xFF000000.toInt())
            .setColorSchemeParams(
                androidx.browser.customtabs.CustomTabsIntent.COLOR_SCHEME_DARK,
                CustomTabColorSchemeParams.Builder().setToolbarColor(0xFF000000.toInt()).build()
            )
        TwaLauncher(this).launch(builder, null, null) { finish() }
    }
}
