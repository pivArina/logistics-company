import React, { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './EditDeliveryForm.module.css';

const EditDeliveryForm = ({ delivery, onClose, onUpdate }) => {
  const [formData, setFormData] = useState({
    customerName: delivery.customerName || '',
    phone: delivery.phone || '',
    address: delivery.address || '',
    cargoType: delivery.cargoType || '',
    weight: delivery.weight || '',
    dimensions: delivery.dimensions || '',
    notes: delivery.notes || '',
    priority: delivery.priority || 'medium',
    status: delivery.status || 'pending'
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.customerName.trim()) {
      newErrors.customerName = 'Имя клиента обязательно';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Телефон обязателен';
    } else if (!/^[\d\s\+\-\(\)]+$/.test(formData.phone)) {
      newErrors.phone = 'Введите корректный номер';
    }
    
    if (!formData.address.trim()) {
      newErrors.address = 'Адрес обязателен';
    }
    
    if (!formData.weight || formData.weight <= 0) {
      newErrors.weight = 'Введите корректный вес';
    }
    
    if (!formData.dimensions.trim()) {
      newErrors.dimensions = 'Габариты обязательны';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onUpdate({
        ...formData,
        weight: parseFloat(formData.weight)
      });
    }
  };

  return (
    <motion.div 
      className={styles.overlay}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div 
        className={styles.modal}
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 50 }}
        onClick={e => e.stopPropagation()}
      >
        <div className={styles.header}>
          <h2 className={styles.title}>
            <span className={styles.titleIcon}>✏️</span>
            Редактирование заявки
          </h2>
          <button className={styles.closeButton} onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGrid}>
            <div className={styles.formGroup}>
              <label className={styles.label}>
                Имя клиента <span className={styles.required}>*</span>
              </label>
              <input
                type="text"
                name="customerName"
                value={formData.customerName}
                onChange={handleChange}
                className={`${styles.input} ${errors.customerName ? styles.error : ''}`}
              />
              {errors.customerName && (
                <span className={styles.errorMessage}>{errors.customerName}</span>
              )}
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Телефон <span className={styles.required}>*</span>
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className={`${styles.input} ${errors.phone ? styles.error : ''}`}
              />
              {errors.phone && (
                <span className={styles.errorMessage}>{errors.phone}</span>
              )}
            </div>

            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
              <label className={styles.label}>
                Адрес доставки <span className={styles.required}>*</span>
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className={`${styles.input} ${errors.address ? styles.error : ''}`}
              />
              {errors.address && (
                <span className={styles.errorMessage}>{errors.address}</span>
              )}
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Тип груза</label>
              <select
                name="cargoType"
                value={formData.cargoType}
                onChange={handleChange}
                className={styles.select}
              >
                <option value="documents">📄 Документы</option>
                <option value="parcel">📦 Посылка</option>
                <option value="furniture">🪑 Мебель</option>
                <option value="equipment">💻 Оборудование</option>
                <option value="other">📦 Другое</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Вес (кг) <span className={styles.required}>*</span>
              </label>
              <input
                type="number"
                name="weight"
                value={formData.weight}
                onChange={handleChange}
                step="0.1"
                min="0"
                className={`${styles.input} ${errors.weight ? styles.error : ''}`}
              />
              {errors.weight && (
                <span className={styles.errorMessage}>{errors.weight}</span>
              )}
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Габариты (см) <span className={styles.required}>*</span>
              </label>
              <input
                type="text"
                name="dimensions"
                value={formData.dimensions}
                onChange={handleChange}
                placeholder="Д×Ш×В"
                className={`${styles.input} ${errors.dimensions ? styles.error : ''}`}
              />
              {errors.dimensions && (
                <span className={styles.errorMessage}>{errors.dimensions}</span>
              )}
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Приоритет</label>
              <div className={styles.priorityButtons}>
                <button
                  type="button"
                  className={`${styles.priorityBtn} ${styles.low} ${formData.priority === 'low' ? styles.active : ''}`}
                  onClick={() => setFormData(prev => ({ ...prev, priority: 'low' }))}
                >
                  🟢 Низкий
                </button>
                <button
                  type="button"
                  className={`${styles.priorityBtn} ${styles.medium} ${formData.priority === 'medium' ? styles.active : ''}`}
                  onClick={() => setFormData(prev => ({ ...prev, priority: 'medium' }))}
                >
                  🟡 Средний
                </button>
                <button
                  type="button"
                  className={`${styles.priorityBtn} ${styles.high} ${formData.priority === 'high' ? styles.active : ''}`}
                  onClick={() => setFormData(prev => ({ ...prev, priority: 'high' }))}
                >
                  🔴 Высокий
                </button>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Статус</label>
              <div className={styles.statusButtons}>
                <button
                  type="button"
                  className={`${styles.statusBtn} ${formData.status === 'pending' ? styles.active : ''}`}
                  onClick={() => setFormData(prev => ({ ...prev, status: 'pending' }))}
                >
                  ⏳ Ожидает
                </button>
                <button
                  type="button"
                  className={`${styles.statusBtn} ${formData.status === 'inProgress' ? styles.active : ''}`}
                  onClick={() => setFormData(prev => ({ ...prev, status: 'inProgress' }))}
                >
                  🚚 В работе
                </button>
              </div>
            </div>

            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
              <label className={styles.label}>Заметки</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                className={styles.textarea}
                rows="3"
              />
            </div>
          </div>

          <div className={styles.actions}>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>
              Отмена
            </button>
            <button type="submit" className={styles.saveBtn}>
              💾 Сохранить изменения
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default EditDeliveryForm;