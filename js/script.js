const SUPABASE_URL = "https://gvhwturhyhcjvlejqtag.supabase.co"
const SUPABASE_KEY = "sb_publishable_dsF4KfW5HwVGNFac2g2f7w_zH3BnHUv"

const SUPABASE = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
)

let blurEffect = document.querySelector(".blurEffect")
let box_creater = document.querySelector(".box_create")
let btn_blur_cancel = document.querySelector(".button_blur_cancel")
let btn_blur_create = document.querySelector(".button_blur_create")
let blur_window = document.querySelector(".blur_window")
let blur_card_name_input = document.querySelector(".blur_card_name_input")

let card_name_input = blur_card_name_input.value

blurEffect.classList.add("hidden")

async function createCard() {
    const { data, error } = await SUPABASE
        .from("cards")
        .insert([
            { name: `${card_name_input}`}
        ]) // create
        .select(); // read .update - update .delete() - delete

    if (error) {
        console.log("Error:", error);
    } else {
        console.log("Created:", data);
    }
}

btn_blur_create.addEventListener("click", () => {
    createCard()
    let createCard = `
    <div class="box">
        <p class="">${}</p>
    </div>`
})

box_creater.addEventListener("click", () => {
    blurEffect.classList.remove("hidden")
    blur_window.classList.remove("hidden")
})
blurEffect.addEventListener("click", () => {
    blurEffect.classList.add("hidden")
    blur_window.classList.add("hidden")
})

/*async function createCard() {
    const { data, error } = await SUPABASE
        .from("cards")
        .insert([
            { name: "Тут буде зберігатися назва картки" }
        ]) // create
        .select(); // read .update - update .delete() - delete

    if (error) {
        console.log("Error:", error);
    } else {
        console.log("Created:", data);
    }
}

createCard();*/