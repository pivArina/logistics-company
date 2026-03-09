import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useDeliveries } from '../context/DeliveryContext';
import styles from './HomePage.module.css';

const HomePage = () => {
  const { getDeliveriesStats } = useDeliveries();
  const stats = getDeliveriesStats();

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const features = [
    {
      title: 'Скорость доставки',
      description: 'Доставляем грузы в кратчайшие сроки благодаря оптимизированным маршрутам и современному автопарку',
      color: '#667eea'
    },
    {
      title: 'Безопасность',
      description: 'Страхование грузов и современные системы мониторинга для полной сохранности ваших отправлений',
      color: '#48bb78'
    },
    {
      title: 'Отслеживание',
      description: 'Возможность отслеживать местоположение груза в реальном времени через личный кабинет',
      color: '#ecc94b'
    },
    {
      title: 'Профессионализм',
      description: 'Опытные логисты и современные технологии для оптимального планирования маршрутов',
      color: '#f56565'
    },
    {
      title: 'Международная доставка',
      description: 'Организуем доставку грузов в любую точку мира с полным таможенным оформлением',
      color: '#9f7aea'
    },
    {
      title: 'Срочная доставка',
      description: 'Экспресс-доставка для особо важных грузов с гарантией соблюдения сроков',
      color: '#ed8936'
    }
  ];

  return (
    <motion.div
      className={styles.homePage}
      initial="initial"
      animate="animate"
      exit={{ opacity: 0 }}
    >
      <section className={styles.hero}>
        <motion.div
          className={styles.heroContent}
          variants={fadeInUp}
        >
          <motion.h1
            className={styles.heroTitle}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
          >
            LogiTrans
          </motion.h1>
          <motion.p
            className={styles.heroSubtitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Ваш надежный партнер в мире логистики
          </motion.p>
          <motion.p
            className={styles.heroDescription}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Быстрая, безопасная и профессиональная доставка грузов по всей России и миру
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Link to="/calendar" className={styles.ctaButton}>
              Создать заявку
              <span className={styles.ctaArrow}>→</span>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className={styles.heroStats}
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          <motion.div
            className={styles.heroStatItem}
            variants={fadeInUp}
          >
            <span className={styles.heroStatValue}>10+</span>
            <span className={styles.heroStatLabel}>лет опыта</span>
          </motion.div>
          <motion.div
            className={styles.heroStatItem}
            variants={fadeInUp}
          >
            <span className={styles.heroStatValue}>5000+</span>
            <span className={styles.heroStatLabel}>доставок</span>
          </motion.div>
          <motion.div
            className={styles.heroStatItem}
            variants={fadeInUp}
          >
            <span className={styles.heroStatValue}>50+</span>
            <span className={styles.heroStatLabel}>городов</span>
          </motion.div>
          <motion.div
            className={styles.heroStatItem}
            variants={fadeInUp}
          >
            <span className={styles.heroStatValue}>98%</span>
            <span className={styles.heroStatLabel}>вовремя</span>
          </motion.div>
        </motion.div>
      </section>

      <section className={styles.features}>
        <motion.div
          className={styles.sectionHeader}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className={styles.sectionTitle}>Почему выбирают нас</h2>
          <p className={styles.sectionSubtitle}>
            Мы предлагаем комплексные логистические решения для вашего бизнеса
          </p>
        </motion.div>

        <motion.div
          className={styles.featuresGrid}
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className={styles.featureCard}
              variants={fadeInUp}
              whileHover={{ y: -10, transition: { type: "spring", stiffness: 300 } }}
            >
              <div className={styles.featureIcon} style={{ background: `${feature.color}20` }}>
                <span style={{ color: feature.color }}>{feature.icon}</span>
              </div>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p className={styles.featureDescription}>{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className={styles.about}>
        <motion.div
          className={styles.aboutContent}
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className={styles.aboutTitle}>О компании</h2>
          <p className={styles.aboutText}>
            LogiTrans - это современная логистическая компания, объединяющая передовые
            технологии и многолетний опыт в сфере грузоперевозок. Мы специализируемся
            на доставке грузов различной сложности, от небольших посылок до крупногабаритных
            промышленных объектов.
          </p>
          <p className={styles.aboutText}>
            Наша миссия - сделать логистику простой, прозрачной и эффективной для каждого клиента.
            Мы постоянно внедряем инновационные решения, оптимизируем маршруты и совершенствуем
            качество обслуживания.
          </p>

          <div className={styles.aboutStats}>
            <div className={styles.aboutStat}>
              <span className={styles.aboutStatValue}>{stats.total}</span>
              <span className={styles.aboutStatLabel}>активных заявок</span>
            </div>
            <div className={styles.aboutStat}>
              <span className={styles.aboutStatValue}>24/7</span>
              <span className={styles.aboutStatLabel}>поддержка</span>
            </div>
            <div className={styles.aboutStat}>
              <span className={styles.aboutStatValue}>100%</span>
              <span className={styles.aboutStatLabel}>гарантия</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className={styles.aboutImage}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className={styles.imagePlaceholder}>
            <span className={styles.imageEmoji}>
              <img
                src="/logistics-company/src/log.png"  
                alt="логистика"      
              />
            </span>
          </div>
        </motion.div>
      </section>

      <section className={styles.cta}>
        <motion.div
          className={styles.ctaContent}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className={styles.ctaTitle}>Готовы начать?</h2>
          <p className={styles.ctaText}>
            Создайте заявку на доставку прямо сейчас и получите индивидуальный расчет
          </p>
          <Link to="/calendar" className={styles.ctaButtonLarge}>
            Перейти в календарь
            <span className={styles.ctaButtonIcon}>Календарь</span>
          </Link>
        </motion.div>
      </section>
    </motion.div>
  );
};

export default HomePage;