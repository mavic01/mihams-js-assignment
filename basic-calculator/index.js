const firstInput = document.getElementById("num1")
const secondInput = document.getElementById("num2")
const button = document.getElementById("add")
const result = document.getElementById("result")
const form = document.getElementById("form")

button.addEventListener("click", () => {
    const sum = Number(firstInput.value) + Number(secondInput.value)
    result.textContent = sum
    form.reset()
})
