import Alpine from "alpinejs"
import collapse from "@alpinejs/collapse"
import anchor from "@alpinejs/anchor"
import focus from "@alpinejs/focus"
import persist from "@alpinejs/persist"
import history from "@aaronbushnell/alpinejs-history"

window.Alpine = Alpine

Alpine.plugin(collapse)
Alpine.plugin(anchor)
Alpine.plugin(focus)
Alpine.plugin(persist)
Alpine.plugin(history)

Alpine.start()
