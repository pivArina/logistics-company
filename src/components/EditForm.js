import React, { useState } from 'react';

const EditForm = ({ delivery, onClose, onUpdate }) => {
  const [formData, setFormData] = useState({
    customerName: delivery.customerName || '',
    phone: delivery.phone || '',
    address: delivery.address || '',
    cargoType: delivery.cargoType || 'parcel',
    weight: delivery.weight || '',
    dimensions: delivery.dimensions || '',
    notes: delivery.notes || '',
    priority: delivery.priority || 'medium',
    status: delivery.status || 'pending'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate({
      ...formData,
      weight: parseFloat(formData.weight) || 0
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000
    }}>
      <div style={{
        background: 'white',
        padding: '30px',
        borderRadius: '10px',
        maxWidth: '500px',
        width: '90%',
        maxHeight: '90vh',
        overflowY: 'auto'
      }}>
        <h2 style={{marginTop: 0}}>Редактирование заявки</h2>
        
        <form onSubmit={handleSubmit}>
          <div style={{marginBottom: '15px'}}>
            <label style={{display: 'block', marginBottom: '5px'}}>Имя клиента:</label>
            <input
              name="customerName"
              value={formData.customerName}
              onChange={handleChange}
              required
              style={{width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd'}}
            />
          </div>

          <div style={{marginBottom: '15px'}}>
            <label style={{display: 'block', marginBottom: '5px'}}>Телефон:</label>
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              style={{width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd'}}
            />
          </div>

          <div style={{marginBottom: '15px'}}>
            <label style={{display: 'block', marginBottom: '5px'}}>Адрес:</label>
            <input
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              style={{width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd'}}
            />
          </div>

          <div style={{marginBottom: '15px'}}>
            <label style={{display: 'block', marginBottom: '5px'}}>Тип груза:</label>
            <select
              name="cargoType"
              value={formData.cargoType}
              onChange={handleChange}
              style={{width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd'}}
            >
              <option value="documents">Документы</option>
              <option value="parcel">Посылка</option>
              <option value="furniture">Мебель</option>
              <option value="equipment">Оборудование</option>
              <option value="other">Другое</option>
            </select>
          </div>

          <div style={{marginBottom: '15px'}}>
            <label style={{display: 'block', marginBottom: '5px'}}>Вес (кг):</label>
            <input
              type="number"
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              required
              step="0.1"
              min="0"
              style={{width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd'}}
            />
          </div>

          <div style={{marginBottom: '15px'}}>
            <label style={{display: 'block', marginBottom: '5px'}}>Габариты (см):</label>
            <input
              name="dimensions"
              value={formData.dimensions}
              onChange={handleChange}
              required
              placeholder="Д×Ш×В"
              style={{width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd'}}
            />
          </div>

          <div style={{marginBottom: '15px'}}>
            <label style={{display: 'block', marginBottom: '5px'}}>Приоритет:</label>
            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              style={{width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd'}}
            >
              <option value="low">Низкий</option>
              <option value="medium">Средний</option>
              <option value="high">Высокий</option>
            </select>
          </div>

          <div style={{marginBottom: '15px'}}>
            <label style={{display: 'block', marginBottom: '5px'}}>Статус:</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              style={{width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd'}}
            >
              <option value="pending">Ожидает</option>
              <option value="inProgress">В работе</option>
            </select>
          </div>

          <div style={{marginBottom: '15px'}}>
            <label style={{display: 'block', marginBottom: '5px'}}>Заметки:</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows="3"
              style={{width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd'}}
            />
          </div>

          <div style={{display: 'flex', gap: '10px'}}>
            <button type="submit" style={{
              flex: 1,
              padding: '10px',
              background: '#4CAF50',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '16px'
            }}>
              Сохранить
            </button>
            <button type="button" onClick={onClose} style={{
              flex: 1,
              padding: '10px',
              background: '#f44336',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '16px'
            }}>
              ✖ Отмена
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditForm;