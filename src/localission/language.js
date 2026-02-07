import {createI18n} from "vue-i18n"
import * as uz from '../localission/uzbek.json'
import * as english from '../localission/english.json'
import * as russian from '../localission/russian.json'
const lang = {
    uz,
    english,
    russian
}
const i18n = createI18n(
    {
        legacy: false,
        locale: 'uz',
        lang
    }
)
export default i18n;