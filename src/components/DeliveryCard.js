import React from 'react';
import styles from './DeliveryCard.module.css';

const DeliveryCard = ({ delivery, onEdit, onDelete }) => {
  if (!delivery) return null;

  const safeData = {
    id: delivery.id || 'no-id',
    customerName: delivery.customerName || 'Не указано',
    priority: delivery.priority || 'medium',
    phone: delivery.phone || 'Не указан',
    address: delivery.address || 'Не указан',
    cargoType: delivery.cargoType || 'Другое',
    weight: delivery.weight || 0,
    dimensions: delivery.dimensions || 'Не указаны',
    notes: delivery.notes || '',
    status: delivery.status || 'pending'
  };

  const getCargoIcon = (type) => {
    const icons = {
      documents: '',
      parcel: '',
      furniture: '',
      equipment: '',
      other: ''
    };
    return icons[type] || '';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      high: '#ff4444',
      medium: '#ffbb33',
      low: '#00C851'
    };
    return colors[priority] || '#ffbb33';
  };

  const getPriorityText = (priority) => {
    const texts = {
      high: '🔴 Высокий',
      medium: '🟡 Средний',
      low: '🟢 Низкий'
    };
    return texts[priority] || '🟡 Средний';
  };

  const getStatusText = (status) => {
    return status === 'pending' ? 'Ожидает' : 'В работе';
  };

  const getStatusColor = (status) => {
    return status === 'pending' ? '#ff9800' : '#4CAF50';
  };

  const priorityColor = getPriorityColor(safeData.priority);
  const priorityText = getPriorityText(safeData.priority);
  const cargoIcon = getCargoIcon(safeData.cargoType);

  return (
    <div className={styles.card} style={{ borderTop: `4px solid ${priorityColor}` }}>
      <div className={styles.actions}>
        <button
          className={styles.editButton}
          onClick={() => onEdit(safeData)}
        >
          Редактировать
        </button>
        <button
          className={styles.deleteButton}
          onClick={() => {
            if (window.confirm('Удалить заявку?')) {
              onDelete(safeData.id);
            }
          }}
        >
          Удалить
        </button>
      </div>

      <div className={styles.header}>
        <div className={styles.customerInfo}>
          <span className={styles.cargoIcon}>{cargoIcon}</span>
          <h3 className={styles.customerName}>{safeData.customerName}</h3>
        </div>
        <span className={styles.priorityBadge} style={{ background: priorityColor }}>
          {priorityText}
        </span>
      </div>

      <div className={styles.content}>
        <div className={styles.infoRow}>
          <span className={styles.infoLabel}>Телефон:</span>
          <span className={styles.infoValue}>{safeData.phone}</span>
        </div>
        <div className={styles.infoRow}>
          <span className={styles.infoLabel}>Адрес:</span>
          <span className={styles.infoValue}>{safeData.address}</span>
        </div>

        <div className={styles.detailsGrid}>
          <div className={styles.detailItem}>
            <span className={styles.detailLabel}>Тип груза</span>
            <span className={styles.detailValue}>
              {safeData.cargoType === 'documents' && 'Документы'}
              {safeData.cargoType === 'parcel' && 'Посылка'}
              {safeData.cargoType === 'furniture' && 'Мебель'}
              {safeData.cargoType === 'equipment' && 'Оборудование'}
              {safeData.cargoType === 'other' && 'Другое'}
            </span>
          </div>
          <div className={styles.detailItem}>
            <span className={styles.detailLabel}>Вес</span>
            <span className={styles.detailValue}>{safeData.weight} кг</span>
          </div>
          <div className={styles.detailItem}>
            <span className={styles.detailLabel}>Габариты</span>
            <span className={styles.detailValue}>{safeData.dimensions}</span>
          </div>
        </div>

        {safeData.notes && (
          <div className={styles.notes}>
            {safeData.notes}
          </div>
        )}
      </div>

      <div className={styles.footer}>
        <span className={styles.deliveryId}>ID: {safeData.id.slice(0, 8)}...</span>
        <span 
          className={styles.statusBadge} 
          style={{ background: getStatusColor(safeData.status) }}
        >
          {getStatusText(safeData.status)}
        </span>
      </div>
    </div>
  );
};

export default DeliveryCard;