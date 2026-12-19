var orders = [];
      var GRANT_LIMIT = 80000;

      function addOrder(event) {
        event.preventDefault();
        var name = document.getElementById("memberName").value;
        var select = document.getElementById("drinkChoice");
        var price = Number(select.value);
        var drinkName = select.options[select.selectedIndex].text.split(" (")[0];
        var qty = Number(document.getElementById("qty").value);

        orders.push({ name: name, drinkName: drinkName, qty: qty, subtotal: price * qty });
        document.getElementById("memberName").value = "";
        renderOrders();
      }

      function removeOrder(index) {
        orders.splice(index, 1);
        renderOrders();
      }

      function resetOrders() {
        orders = [];
        renderOrders();
      }

      function updateAsciiBar(total) {
        var percent = Math.min(100, Math.round((total / GRANT_LIMIT) * 100));
        var filled = Math.round((percent / 100) * 20);
        var empty = 20 - filled;
        var bar = "[" + "#".repeat(filled) + ".".repeat(empty) + "] " + percent + "%";
        var barEl = document.getElementById("asciiBar");
        barEl.innerHTML = "<b>" + bar + "</b>";
        barEl.setAttribute("color", total > GRANT_LIMIT ? "#cc0000" : "#008000");
      }

      function renderOrders() {
        var tbody = document.getElementById("orderTable");
        tbody.innerHTML = "";

        if (orders.length === 0) {
          tbody.innerHTML = '<tr><td colspan="4" align="center"><tt>No orders in ledger yet. Use the form above!</tt></td></tr>';
        }

        var total = 0;
        for (var i = 0; i < orders.length; i++) {
          var item = orders[i];
          total += item.subtotal;
          var row = document.createElement("tr");
          row.innerHTML =
            "<td><font face='Courier'>" + item.name + "</font></td>" +
            "<td><font face='Courier'>" + item.qty + "x " + item.drinkName + "</font></td>" +
            "<td align='right'><font face='Courier'>Rp " + item.subtotal.toLocaleString("id-ID") + "</font></td>" +
            "<td align='center'><input type='button' value='X' onclick='removeOrder(" + i + ")' /></td>";
          tbody.appendChild(row);
        }

        document.getElementById("totalDisplay").innerHTML = total.toLocaleString("id-ID");
        document.getElementById("remainDisplay").innerHTML = Math.max(0, GRANT_LIMIT - total).toLocaleString("id-ID");
        updateAsciiBar(total);
      }
