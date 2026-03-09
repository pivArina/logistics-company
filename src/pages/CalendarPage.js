import React, { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { useDeliveries } from '../context/DeliveryContext';
import DeliveryForm from '../components/DeliveryForm';
import DeliveryCard from '../components/DeliveryCard';
import EditForm from '../components/EditForm';
import styles from './CalendarPage.module.css';

const CalendarPage = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showForm, setShowForm] = useState(false);
  const [editingDelivery, setEditingDelivery] = useState(null);
  
  const { getDeliveriesByDate, updateDelivery, deleteDelivery } = useDeliveries();

  const dayDeliveries = getDeliveriesByDate(selectedDate);

  const handleEdit = (delivery) => {
    setEditingDelivery(delivery);
  };

  const handleUpdate = (updatedData) => {
    updateDelivery(editingDelivery.id, updatedData);
    setEditingDelivery(null);
  };

  const handleDelete = (id) => {
    deleteDelivery(id);
  };

  const tileContent = ({ date, view }) => {
    if (view === 'month') {
      const deliveriesOnDate = getDeliveriesByDate(date);
      if (deliveriesOnDate.length > 0) {
        return (
          <span className={styles.deliveryBadge}>
            {deliveriesOnDate.length}
          </span>
        );
      }
    }
    return null;
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.title}>
            <span className={styles.titleIcon}></span>
            Календарь доставок
          </h1>
          
          <div className={styles.calendarWrapper}>
            <Calendar
              onChange={setSelectedDate}
              value={selectedDate}
              locale="ru-RU"
              tileContent={tileContent}
              className={styles.calendar}
            />
          </div>

          <div className={styles.header}>
            <h2 className={styles.headerTitle}>
              Заявки на 
              <span className={styles.headerDate}>
                {selectedDate.toLocaleDateString('ru-RU', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}
              </span>
            </h2>
            <button
              className={styles.addButton}
              onClick={() => setShowForm(true)}
            >
              <span className={styles.addButtonIcon}>+</span>
              Новая заявка
            </button>
          </div>

          <div className={styles.deliveriesContainer}>
            {dayDeliveries.length > 0 ? (
              <div>
                {dayDeliveries.map(delivery => (
                  <DeliveryCard
                    key={delivery.id}
                    delivery={delivery}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            ) : (
              <div className={styles.emptyState}>
                <div className={styles.emptyStateIcon}>📭</div>
                <h3 className={styles.emptyStateTitle}>Нет заявок на эту дату</h3>
                <p className={styles.emptyStateText}>
                  Нажмите кнопку "Новая заявка" чтобы создать первую заявку
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {showForm && (
        <DeliveryForm
          selectedDate={selectedDate}
          onClose={() => setShowForm(false)}
        />
      )}

      {editingDelivery && (
        <EditForm
          delivery={editingDelivery}
          onClose={() => setEditingDelivery(null)}
          onUpdate={handleUpdate}
        />
      )}
    </div>
  );
};

export default CalendarPage;