import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import { v4 as uuidv4 } from 'uuid';

const DeliveryContext = createContext();

export const useDeliveries = () => {
  const context = useContext(DeliveryContext);
  if (!context) {
    throw new Error('useDeliveries must be used within DeliveryProvider');
  }
  return context;
};

export const DeliveryProvider = ({ children }) => {
  const [deliveries, setDeliveries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterDate, setFilterDate] = useState(new Date());

  
  const migrateDelivery = (delivery) => {
    return {
      id: delivery.id || uuidv4(),
      customerName: delivery.customerName || 'Не указано',
      phone: delivery.phone || 'Не указан',
      address: delivery.address || 'Не указан',
      cargoType: delivery.cargoType || 'other',
      weight: delivery.weight || 0,
      dimensions: delivery.dimensions || 'Не указаны',
      notes: delivery.notes || '',
      priority: delivery.priority || 'medium',
      status: delivery.status || 'pending',
      createdAt: delivery.createdAt || new Date().toISOString(),
      date: delivery.date || new Date().toISOString()
    };
  };


  useEffect(() => {
    try {
      const savedDeliveries = localStorage.getItem('deliveries');
      if (savedDeliveries) {
        const parsed = JSON.parse(savedDeliveries);
        const migrated = parsed.map(migrateDelivery);
        setDeliveries(migrated);
        localStorage.setItem('deliveries', JSON.stringify(migrated));
      }
    } catch (error) {
      console.error('Error loading deliveries:', error);
      toast.error('Ошибка при загрузке данных');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!loading) {
      localStorage.setItem('deliveries', JSON.stringify(deliveries));
    }
  }, [deliveries, loading]);

  const addDelivery = useCallback((deliveryData) => {
    const newDelivery = migrateDelivery({
      id: uuidv4(),
      ...deliveryData,
      createdAt: new Date().toISOString()
    });

    setDeliveries(prev => {
      const updated = [...prev, newDelivery];
      toast.success('Заявка успешно создана!');
      return updated;
    });

    return newDelivery;
  }, []);

  const updateDelivery = useCallback((id, updatedData) => {
    setDeliveries(prev => {
      const updated = prev.map(delivery => 
        delivery.id === id ? migrateDelivery({ ...delivery, ...updatedData }) : delivery
      );
      toast.success('Заявка обновлена');
      return updated;
    });
  }, []);

  const deleteDelivery = useCallback((id) => {
    setDeliveries(prev => {
      const updated = prev.filter(delivery => delivery.id !== id);
      toast.success('Заявка удалена');
      return updated;
    });
  }, []);

  const getDeliveriesByDate = useCallback((date) => {
    const dateString = new Date(date).toDateString();
    return deliveries.filter(delivery => {
      const deliveryDate = delivery.date ? new Date(delivery.date).toDateString() : null;
      return deliveryDate === dateString;
    });
  }, [deliveries]);

  const getDeliveriesStats = useCallback(() => {
    const today = new Date().toDateString();
    const todayDeliveries = deliveries.filter(d => {
      const deliveryDate = d.date ? new Date(d.date).toDateString() : null;
      return deliveryDate === today;
    }).length;
    
    const upcomingDeliveries = deliveries.filter(d => {
      const deliveryDate = d.date ? new Date(d.date) : null;
      return deliveryDate && deliveryDate > new Date();
    }).length;

    return {
      total: deliveries.length,
      today: todayDeliveries,
      upcoming: upcomingDeliveries
    };
  }, [deliveries]);

  const value = {
    deliveries,
    loading,
    filterDate,
    setFilterDate,
    addDelivery,
    updateDelivery,
    deleteDelivery,
    getDeliveriesByDate,
    getDeliveriesStats
  };

  return (
    <DeliveryContext.Provider value={value}>
      {children}
    </DeliveryContext.Provider>
  );
};