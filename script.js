const input = document.getElementById("input-main")

input.addEventListener("keyup", (event) => {
    let start = input.selectionStart;
    let end = input.selectionEnd;
    let string1 = input.value.substring(0, Math.max(start - 2, 0))
    let stringSpecial = input.value.substring(Math.max(0, start - 2), start)
    let string2 = input.value.substring(start, input.value.length)
    let string

    input.value = input.value.toLowerCase()

    if (stringSpecial.includes("aa")) {
        stringSpecial = "æ"
        start -= 1
        end -= 1
    }
    else if (stringSpecial.includes("ah")) {
        stringSpecial = "ɑ"
        start -= 1
        end -= 1
    }
    else if (stringSpecial.includes("oh")) {
        stringSpecial = "ɔ"
        start -= 1
        end -= 1
    }
    else if (stringSpecial.includes("uh")) {
        stringSpecial = "ə"
        start -= 1
        end -= 1
    }
    else if (stringSpecial.includes("ay")) {
        stringSpecial = "eɪ"
    }
    else if (stringSpecial.includes("ei")) {
        stringSpecial = "eɪ"
    }
    else if (stringSpecial.includes("eh")) {
        stringSpecial = "ε"
        start -= 1
        end -= 1
    }
    else if (stringSpecial.includes("ai")) {
        stringSpecial = "aɪ"
    }
    else if (stringSpecial.includes("ay")) {
        stringSpecial = "eɪ"
    }
    else if (stringSpecial.includes("ee")) {
        stringSpecial = "i"
        start -= 1
        end -= 1
    }
    else if (stringSpecial.includes("ow")) {
        stringSpecial = "oʊ"
    }
    else if (stringSpecial.includes("ur")) {
        stringSpecial = "ɜ"
        start -= 1
        end -= 1
    }
    else if (stringSpecial.includes("ou")) {
        stringSpecial = "oʊ"
    }
    else if (stringSpecial.includes("ih")) {
        stringSpecial = "ɪ"
        start -= 1
        end -= 1
    }
    else if (stringSpecial.includes("ch")) {
        stringSpecial = "ʧ"
        start -= 1
        end -= 1
    }
    else if (stringSpecial.includes("sh")) {
        stringSpecial = "ʃ"
        start -= 1
        end -= 1
    }
    else if (stringSpecial.includes("ng")) {
        stringSpecial = "ŋ"
        start -= 1
        end -= 1
    }
    else if (stringSpecial.includes("aw")) {
        stringSpecial = "aʊ"
    }
    else if (stringSpecial.includes("ug")) {
        stringSpecial = "ʌ"
        start -= 1
        end -= 1
    }
    else if (stringSpecial.includes("zh")) {
        stringSpecial = "ʒ"
        start -= 1
        end -= 1
    }
    else if (stringSpecial.includes("th")) {
        stringSpecial = "θ"
        start -= 1
        end -= 1
    }
    else if (stringSpecial.includes("dh")) {
        stringSpecial = "ð"
        start -= 1
        end -= 1
    }
    else if (stringSpecial.includes("oi")) {
        stringSpecial = "ɔɪ"
    }
    else if (stringSpecial.includes("yu")) {
        stringSpecial = "ʝu"
    }
    else if (stringSpecial.includes("ʝu")) {
        stringSpecial = "ʝu"
    }
    else if (stringSpecial.includes("u.")) {
        stringSpecial = "ʊ"
        start -= 1
        end -= 1
    }
    else if (stringSpecial.includes("j")) {
        string1 = input.value.substring(0, Math.max(start - 1, 0))
        stringSpecial = input.value.substring(Math.max(0, start - 1), start)
        string2 = input.value.substring(start, input.value.length)
        stringSpecial = "ʤ"
    }
    else if (stringSpecial.includes("r")) {
        string1 = input.value.substring(0, Math.max(start - 1, 0))
        stringSpecial = input.value.substring(Math.max(0, start - 1), start)
        string2 = input.value.substring(start, input.value.length)
        stringSpecial = "ɹ"
    }
    else if (stringSpecial.includes(",")) {
        string1 = input.value.substring(0, Math.max(start - 1, 0))
        stringSpecial = input.value.substring(Math.max(0, start - 1), start)
        string2 = input.value.substring(start, input.value.length)
        stringSpecial = "ˌ"
    }
    else if (stringSpecial.includes("y")) {
        string1 = input.value.substring(0, Math.max(start - 1, 0))
        stringSpecial = input.value.substring(Math.max(0, start - 1), start)
        string2 = input.value.substring(start, input.value.length)
        stringSpecial = "ʝ"
    }
    else if (stringSpecial.includes("E")) {
        string1 = input.value.substring(0, Math.max(start - 1, 0))
        stringSpecial = input.value.substring(Math.max(0, start - 1), start)
        string2 = input.value.substring(start, input.value.length)
        stringSpecial = "ε"
    }
    else if (stringSpecial.includes("A")) {
        string1 = input.value.substring(0, Math.max(start - 1, 0))
        stringSpecial = input.value.substring(Math.max(0, start - 1), start)
        string2 = input.value.substring(start, input.value.length)
        stringSpecial = "ə"
    }
    else if (stringSpecial.includes("c")) {
        string1 = input.value.substring(0, Math.max(start - 1, 0))
        stringSpecial = input.value.substring(Math.max(0, start - 1), start)
        string2 = input.value.substring(start, input.value.length)
        stringSpecial = "k"
    }
    else if (stringSpecial.includes("x")) {
        string1 = input.value.substring(0, Math.max(start - 1, 0))
        stringSpecial = input.value.substring(Math.max(0, start - 1), start)
        string2 = input.value.substring(start, input.value.length)
        stringSpecial = "ks"
        start += 1
        end += 1
    }


    string = string1 + stringSpecial + string2
    input.value = string
    input.setSelectionRange(start, end)
});
document.getElementById("submit").addEventListener("click", () => { input.value = input.value.toLowerCase(); navigator.clipboard.writeText(input.value) });