import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDeliveries } from '../context/DeliveryContext';
import styles from './DeliveryForm.module.css';

const DeliveryForm = ({ selectedDate, onClose }) => {
  const { addDelivery } = useDeliveries();
  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    address: '',
    cargoType: 'parcel',
    weight: '',
    dimensions: '',
    notes: '',
    priority: 'medium'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    addDelivery({
      ...formData,
      date: selectedDate,
      weight: parseFloat(formData.weight) || 0
    });
    
    onClose();
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const setPriority = (priority) => {
    setFormData({
      ...formData,
      priority
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            <span className={styles.titleIcon}></span>
            Новая заявка
          </h2>
          <button className={styles.closeButton} onClick={onClose}>
            ×
          </button>
        </div>

        <div className={styles.dateInfo}>
          <span className={styles.dateIcon}></span>
          Дата доставки: {formatDate(selectedDate)}
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGrid}>
            {}
            <div className={styles.formGroup}>
              <label className={styles.label}>
                Имя клиента <span className={styles.required}>*</span>
              </label>
              <input
                type="text"
                name="customerName"
                value={formData.customerName}
                onChange={handleChange}
                required
                className={styles.input}
                placeholder="Введите имя"
              />
            </div>

            {}
            <div className={styles.formGroup}>
              <label className={styles.label}>
                Телефон <span className={styles.required}>*</span>
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className={styles.input}
                placeholder="+375 (29) 123-45-67"
              />
            </div>

            {}
            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
              <label className={styles.label}>
                Адрес доставки <span className={styles.required}>*</span>
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                className={styles.input}
                placeholder="Город, улица, дом, квартира"
              />
            </div>

            {}
            <div className={styles.formGroup}>
              <label className={styles.label}>Тип груза</label>
              <select
                name="cargoType"
                value={formData.cargoType}
                onChange={handleChange}
                className={styles.select}
              >
                <option value="documents">Документы</option>
                <option value="parcel">Посылка</option>
                <option value="furniture">Мебель</option>
                <option value="equipment">Оборудование</option>
                <option value="other">Другое</option>
              </select>
            </div>

            {/* Вес */}
            <div className={styles.formGroup}>
              <label className={styles.label}>
                Вес (кг) <span className={styles.required}>*</span>
              </label>
              <input
                type="number"
                name="weight"
                value={formData.weight}
                onChange={handleChange}
                required
                step="0.1"
                min="0"
                className={styles.input}
                placeholder="0.0"
              />
            </div>

            {}
            <div className={styles.formGroup}>
              <label className={styles.label}>
                Габариты (см) <span className={styles.required}>*</span>
              </label>
              <input
                type="text"
                name="dimensions"
                value={formData.dimensions}
                onChange={handleChange}
                required
                className={styles.input}
                placeholder="Д×Ш×В"
              />
            </div>

            {}
            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
              <label className={styles.label}>Приоритет</label>
              <div className={styles.priorityGroup}>
                <button
                  type="button"
                  className={`${styles.priorityButton} ${styles.low} ${formData.priority === 'low' ? styles.active : ''}`}
                  onClick={() => setPriority('low')}
                >
                  🟢 Низкий
                </button>
                <button
                  type="button"
                  className={`${styles.priorityButton} ${styles.medium} ${formData.priority === 'medium' ? styles.active : ''}`}
                  onClick={() => setPriority('medium')}
                >
                  🟡 Средний
                </button>
                <button
                  type="button"
                  className={`${styles.priorityButton} ${styles.high} ${formData.priority === 'high' ? styles.active : ''}`}
                  onClick={() => setPriority('high')}
                >
                  🔴 Высокий
                </button>
              </div>
            </div>

            {}
            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
              <label className={styles.label}>Заметки</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                className={styles.textarea}
                placeholder="Дополнительная информация..."
                rows="3"
              />
            </div>
          </div>

          {}
          <div className={styles.actions}>
            <button type="submit" className={styles.submitButton}>
              <span></span>
              Создать заявку
            </button>
            <button type="button" className={styles.cancelButton} onClick={onClose}>
              <span>✖</span>
              Отмена
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DeliveryForm;