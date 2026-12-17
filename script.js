function updateDiscount() {
    const discount = Number(
        document.getElementById("discount").value
    );

    document.getElementById("discountValue").textContent =
        discount + "%";

    document.getElementById("discountDescription").textContent =
        "運転者は均等割りの" + discount + "%を支払います。";
}

function calculate() {
    const distance = Number(document.getElementById("distance").value);
    const efficiency = Number(document.getElementById("efficiency").value);
    const price = Number(document.getElementById("price").value);
    const toll = Number(document.getElementById("toll").value);
    const parking = Number(document.getElementById("parking").value);
    const people = Number(document.getElementById("people").value);
    const discount = Number(document.getElementById("discount").value);
    const roundTrip = document.getElementById("roundTrip").checked;

    if (
        distance <= 0 ||
        efficiency <= 0 ||
        price <= 0 ||
        toll < 0 ||
        parking < 0 ||
        people < 1 ||
        !Number.isInteger(people)
    ) {
        alert("正しい数値を入力してください。");
        return;
    }

    const totalDistance = roundTrip ? distance * 2 : distance;
    const gas = totalDistance / efficiency * price;
    const total = Math.round(gas + toll + parking);

    let driver = total;
    let passengerText = "同乗者なし";

    if (people > 1) {
        driver = Math.floor(total / people * discount / 100);

        const remaining = total - driver;
        const passenger = Math.floor(remaining / (people - 1));
        const extra = remaining % (people - 1);

        if (extra === 0) {
            passengerText =
                "同乗者1人：" + passenger.toLocaleString() + "円";
        } else {
            passengerText =
                "同乗者" + extra + "人：" +
                (passenger + 1).toLocaleString() + "円 ／ 残り" +
                (people - 1 - extra) + "人：" +
                passenger.toLocaleString() + "円";
        }
    }

    document.getElementById("total").textContent =
        "合計費用：" + total.toLocaleString() + "円";

    document.getElementById("driver").textContent =
        "運転者：" + driver.toLocaleString() + "円";

    document.getElementById("passenger").textContent =
        passengerText;
}