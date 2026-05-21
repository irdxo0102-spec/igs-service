case "gas-job":

  rightSideContainer.innerHTML = `

    <div class="service-container">

      <h2 class="service-title">২. গ্যাস সার্ভিস ও মূল্যতালিকা</h2>

      <table class="price-table">

        <thead>

          <tr>

            <th class="th-left">সেবার বিবরণ</th>

            <th class="th-right">মজুরি (টাকা)</th>

          </tr>

        </thead>

        <tbody>

          <tr>

            <td class="td-left">গ্যাস চুলা মেরামত (মালামাল ছাড়া)</td>

            <td class="td-right">ফিক্সড রেট</td>

          </tr>

          <tr>

            <td class="td-left">লিক চেক</td>

            <td class="td-right">১০০৳</td>

          </tr>

          <tr>

            <td class="td-left">চুলা লাগানো (ছোট চুলা)</td>

            <td class="td-right">২৭০৳</td>

          </tr>

          <tr>

            <td class="td-left">চুলা লাগানো (বড় চুলা)</td>

            <td class="td-right">৪২০৳</td>

          </tr>

          <tr>

            <td class="td-left">বার্নার পরিষ্কার</td>

            <td class="td-right">১৬০৳</td>

          </tr>

        </tbody>

      </table>

    </div>

  `;

  break;

// গ্যাস মডাল ওপেন করার জন্য

function openGasModal() {

  document.getElementById("gasModal").style.display = "block";

}

// গ্যাস মডাল বন্ধ করার জন্য

function closeGasModal() {

  document.getElementById("gasModal").style.display = "none";

}