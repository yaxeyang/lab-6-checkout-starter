import { formatKip } from "../data.js"; // use formatKip(n) for prices

// CHECKPOINT 4 — show the customer what they ordered.
// `order` looks like: { customer: { fullName, phone, ... }, items: [...], total }
// Show at least: a thank-you with the name, the items, delivery choice, and the grand total.
function OrderSummary({ order, onBackToShop }) {
  console.log("DATA FROM CHECKOUT:", order);

  // const mockOrder = {
  //   customer: {
  //     fullName: "kevin",
  //     phone: "28900520",
  //     email: "",
  //     province: "ນະຄອນຫຼວງວຽງຈັນ",
  //     delivery: "pickup",
  //     address: "",
  //     payment: "ສົດ",
  //     note: ":",
  //     agree: true,
  //   },
  //   items: [
  //     {
  //       id: 2,
  //       name: "ຜ້າໄໝ",
  //       emoji: "🧣",
  //       price: 150000,
  //       category: "ເຄື່ອງນຸ່ງ",
  //       inStock: true,
  //       qty: 1,
  //     },
  //   ],
  //   total: 150000,
  // };

  const {
    fullName,
    email,
    phone,
    province,
    delivery,
    address,
    payment,
    note,
    agree,
  } = order.customer;

  return (
    <div className="summary" data-testid="summary">
      <div className="summary-icon">✅</div>
      <h2 className="checkout-title">ສັ່ງຊື້ສຳເລັດ · Order placed</h2>

      <p>ຂອບໃຈ {order.customer.fullName} ນີ້ແມ່ນສິ່ງເຈົ້າສັ່ງ!</p>

      <ul className="cart-list">
        {order.items.map((item) => (
          <li key={item.id} className="cart-item">
            <span className="emoji">{item.emoji}</span>
            <div className="info">
              <div className="name">
                {item.name} x {item.qty}
              </div>
              <div className="line">{formatKip(item.price * item.qty)}</div>
            </div>
          </li>
        ))}
      </ul>

      <div className="summary-list">
        <dt>ເບີໂທ</dt>
        <dd>{order.customer.phone}</dd>

        {order.customer.email && (
          <>
            <dt>ອີເມວ</dt>
            <dd>{order.customer.email}</dd>
          </>
        )}

        <dt>ແຂວງ</dt>
        <dd>{order.customer.province}</dd>

        <dt>ການຮັບສິນຄ້າ</dt>
        <dd>
          {order.customer.delivery === "pickup"
            ? "ຮັບສິນຄ້າທີ່ຮ້ານ"
            : "ສົ່ງໄປທີ່ບ້ານ"}
        </dd>
        
        <dt>ວິທີຊຳລະ</dt>
        <dd>{order.customer.payment === "ສົດ" ? "ສົດ" : "ໂດຍການເຄື່ອງຈັກ"}</dd>

        
        {order.customer.note && (
          <>
          <dt>ໝາຍເຫດ</dt>
            <dt>ໝາຍເຫດ</dt>
            <dd>{order.customer.note}</dd>
          </>
        )}
      </div>

      <div className="total">
        <span>ລວມທັງໝົດ</span>
        <d>{formatKip(order.total)}</d>
      </div>

      <button className="submit-btn" onClick={onBackToShop}>
        ← ກັບໄປຮ້ານ
      </button>
    </div>
  );
}

export default OrderSummary;
