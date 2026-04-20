const input = document.getElementById("name")
const button =document.getElementById("btn")
const wrapper = document.getElementById("wrapper")
const form = document.getElementById("form")
const greeting = document.createElement("p")



button.addEventListener("click", () => {
    wrapper.appendChild(greeting)
    greeting.classList.add("greeting")
    greeting.textContent = `Hello, ${input.value}`
    input.value = ""
})