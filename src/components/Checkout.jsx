import { useState } from "react";
import { DELIVERY_FEE, formatKip, provinces } from "../data.js";

const emptyForm = {
  fullName: "",
  phone: "",
  email: "",
  province: "",
  delivery: "",
  address: "",
  payment: "",
  note: "",
  agree: false,
};

function validate(data) {
  const newErrors = {};

  if (!data.fullName.trim()) {
    newErrors.fullName = "ກະລຸນາປ້ອນຊື່ ແລະ ນາມສະກຸນ";
  }

  const cleanPhone = data.phone.trim();
  if (!cleanPhone) {
    newErrors.phone = "ກະລຸນາປ້ອນເບີໂທ";
  } else if (!/^\d+$/.test(cleanPhone)) {
    newErrors.phone = "ເບີໂທຕ້ອງເປັນຕົວເລກເທົ່ານັ້ນ";
  }

  if (data.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    newErrors.email = "ຮູບແບບອີເມວບໍ່ຖືກຕ້ອງ";
  }

  if (!data.delivery) {
    newErrors.delivery = "ກະລຸນາເລືອກວິທີການຮັບສິນຄ້າ";
  }

  if (data.delivery === "home" && !data.address.trim()) {
    newErrors.address = "ກະລຸນາປ້ອນທີ່ຢູ່ສຳລັບຈັດສົ່ງ";
  }

  if (!data.agree) {
    newErrors.agree = "ກະລຸນາຍອມຮັບຂໍ້ຕົກລົງກ່ອນຢືນຢັນ";
  }
  if (!data.province || data.province === "---ແຂວງ---") {
    newErrors.province = "ກະລຸນາເລືອກແຂວງ";
  }

  return newErrors;
}

function Checkout({ cart, total, onBack, onPlaceOrder }) {
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrors((prev) => {
      if (!prev[name]) return prev;
      const updated = { ...prev };
      delete updated[name];
      return updated;
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    onPlaceOrder({
      ...formData,
      deliveryFee: formData.delivery === "home" ? DELIVERY_FEE : 0,
      grandTotal: total + (formData.delivery === "home" ? DELIVERY_FEE : 0),
    });
  }

  const deliveryFee = formData.delivery === "home" ? DELIVERY_FEE : 0;
  const grandTotal = total + deliveryFee;

  return (
    <div className="checkout">
      <button type="button" className="back-link" onClick={onBack}>
        ← ກັບໄປຮ້ານ
      </button>
      <h2 className="checkout-title">ຂໍ້ມູນການສັ່ງຊື້ · Checkout</h2>

      <div className="checkout-layout">
        <form onSubmit={handleSubmit} noValidate className="form-card">
          <div className="field">
            <label htmlFor="fullName">ຊື່ ແລະ ນາມສະກຸນ *</label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              value={formData.fullName}
              onChange={handleChange}
            />
            {errors.fullName && <span className="error">{errors.fullName}</span>}
          </div>

          <div className="field">
            <label htmlFor="phone">
              ເບີໂທ * <span className="hint">(ຕົວເລກເທົ່ານັ້ນ ເຊັ່ນ 02055512345)</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
            />
            {errors.phone && <span className="error">{errors.phone}</span>}
          </div>

          <div className="field">
            <label htmlFor="email">
              ອີເມວ <span className="hint">(ບໍ່ບັງຄັບ)</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <span className="error">{errors.email}</span>}
          </div>

          <div className="field">
            <label htmlFor="province">ແຂວງ</label>
            <select
              id="province"
              name="province"
              value={formData.province}
              onChange={handleChange}
            >
              {provinces.map((value) => (
                <option value={value} key={value}>
                  {value}
                </option>
              ))}
            </select>
            {errors.province && <span className="error">{errors.province}</span>}
          </div>

          <fieldset>
            <legend>ການຮັບສິນຄ້າ</legend>
            <label className="choice">
              <input
                type="radio"
                name="delivery"
                value="pickup"
                checked={formData.delivery === "pickup"}
                onChange={handleChange}
              />
              (ມາຮັບເອງ) ຟຣີ
            </label>
            <label className="choice">
              <input
                type="radio"
                name="delivery"
                value="home"
                checked={formData.delivery === "home"}
                onChange={handleChange}
              />
              ສົ່ງເຖິງເຮືອນທ່ານ + {formatKip(DELIVERY_FEE)}
            </label>
            {errors.delivery && <span className="error">{errors.delivery}</span>}
          </fieldset>

          {formData.delivery === "home" && (
            <div className="field">
              <label htmlFor="address">ທີ່ຢູ່ *</label>
              <input
                id="address"
                name="address"
                type="text"
                value={formData.address}
                onChange={handleChange}
              />
              {errors.address && <span className="error">{errors.address}</span>}
            </div>
          )}

          <div className="field">
            <label htmlFor="payment">ວິທີການຊຳລະ</label>
            <select
              id="payment"
              name="payment"
              value={formData.payment}
              onChange={handleChange}
            >
              <option value="cash">ເງິນສົດ</option>
              <option value="transfer">ໂອນເງິນຜ່ານທະນາຄານ</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="note">ໝາຍເຫດ</label>
            <span className="hint">({formData.note.length}/120)</span>
            <textarea
              id="note"
              name="note"
              rows="3"
              maxLength="120"
              value={formData.note}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label htmlFor="agree">
              <input
                id="agree"
                name="agree"
                type="checkbox"
                checked={formData.agree}
                onChange={handleChange}
              />
              ຂໍ້ຕົກລົງ
            </label>
            {errors.agree && <span className="error">{errors.agree}</span>}
          </div>

          <button type="submit" className="submit-btn">
            ຢືນຢັນການສັ່ງຊື້
          </button>
        </form>

        <aside className="recap">
          <div className="cart-title">ສິ່ງທີ່ສັ່ງ</div>
          <ul className="cart-list">
            {cart.map((item) => (
              <li key={item.id} className="cart-item">
                <span className="emoji">{item.emoji}</span>
                <div className="info">
                  <div className="name">
                    {item.name} × {item.qty}
                  </div>
                  <div className="line">{formatKip(item.price * item.qty)}</div>
                </div>
              </li>
            ))}
          </ul>
          <div className="recap-row">
            <span>ສິນຄ້າ</span>
            <span>{formatKip(total)}</span>
          </div>
          <div className="recap-row">
            <span>ຄ່າສົ່ງ</span>
            <span>{formatKip(deliveryFee)}</span>
          </div>
          <div className="total">
            <span>ລວມທັງໝົດ</span>
            <b data-testid="grand-total">{formatKip(grandTotal)}</b>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Checkout;