import React, { useState } from 'react';
import './App.css';

// --- ДАННЫЕ-ЗАГЛУШКИ ---
const tokens = [
  { id: 1, name: 'Bitcoin', symbol: 'BTC', icon: 'https://raw.githubusercontent.com/spothq/cryptocurrency-icons/master/svg/color/btc.svg', price: '68,123.45', balanceUSD: '5,109.25', enabled: true },
  { id: 2, name: 'Ethereum', symbol: 'ETH', icon: 'https://raw.githubusercontent.com/spothq/cryptocurrency-icons/master/svg/color/eth.svg', price: '3,789.12', balanceUSD: '1,515.65', enabled: true },
  { id: 3, name: 'Tether', symbol: 'USDT', icon: 'https://raw.githubusercontent.com/spothq/cryptocurrency-icons/master/svg/color/usdt.svg', price: '1.00', balanceUSD: '731.83', enabled: false },
];

// --- КОМПОНЕНТЫ ---

const SortPopup = ({ show, onClose, setSortType, sortType }) => {
  if (!show) return null;
  const sortOptions = ['Баланс', 'Название', 'По изменению цены (%)'];

  return (
    <div className="modal-overlay centered-overlay" onClick={onClose}>
      <div className="popup-content" onClick={e => e.stopPropagation()}>
        <h3 className="popup-title">Сортировать</h3>
        <div className="sort-options-list">
          {sortOptions.map(option => (
            <button 
              key={option} 
              className={`sort-option-button ${sortType === option ? 'active' : ''}`}
              onClick={() => { setSortType(option); onClose(); }}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const FilterPanel = ({ show, onClose }) => {
  if (!show) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <header className="modal-header">
          <button className="header-icon-button"><i className="fas fa-plus"></i></button>
          <h3>Токены</h3>
          <button onClick={onClose} className="modal-close-button">Готово</button>
        </header>
        <div className="modal-body">
          <div className="search-bar-container">
            <i className="fas fa-search search-icon"></i>
            <input type="text" placeholder="Поиск" className="search-input" />
          </div>
          <div className="token-list-filter">
            {tokens.map(token => (
              <div key={token.id} className="token-filter-item">
                <img src={token.icon} alt={token.name} className="token-icon" />
                <span className="token-name">{token.name}</span>
                <label className="switch">
                  <input type="checkbox" defaultChecked={token.enabled} />
                  <span className="slider round"></span>
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const ActionModal = ({ modalState, closeModal }) => {
  if (!modalState.isOpen || modalState.type === 'filter') return null;

  const titles = {
    send: 'Отправить',
    receive: 'Получить',
    swap: 'Обмен',
  };

  return (
    <div className="modal-overlay" onClick={closeModal}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <header className="modal-header">
          <h3>{titles[modalState.type]}</h3>
          <button onClick={closeModal} className="modal-close-button">Отменить</button>
        </header>
        <div className="modal-body">
          <div className="search-bar-container">
            <i className="fas fa-search search-icon"></i>
            <input type="text" placeholder="Поиск" className="search-input" />
          </div>
          <div className="token-list">
            {tokens.map(token => (
              <div key={token.symbol} className="token-item">
                <img src={token.icon} alt={token.name} className="token-icon" />
                <div className="token-info">
                  <span className="token-name">{token.name}</span>
                  <span className="token-price">${token.price}</span>
                </div>
                <div className="token-balance">
                  <span className="token-balance-usd">${token.balanceUSD}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const BalanceScreen = ({ openModal, openFilter }) => {
  const [showSort, setShowSort] = useState(false);
  const [sortType, setSortType] = useState('Баланс');

  const btcPrice = 68123.45;
  const totalUSD = 7356.73;
  const totalBTC = (totalUSD / btcPrice).toFixed(8);

  return (
    <>
      <SortPopup show={showSort} onClose={() => setShowSort(false)} setSortType={setSortType} sortType={sortType} />
      <div className="screen-content">
        <header className="app-header">
          <button className="icon-button"><i className="fas fa-wallet"></i></button>
          <div className="wallet-title">
            <span>Wallet 1</span>
            <i className="fas fa-chevron-down" style={{ fontSize: '14px', marginLeft: '4px' }}></i>
          </div>
          <button className="icon-button">
            <img src={process.env.PUBLIC_URL + '/img/frame-7463.svg'} alt="Scan QR" className="header-image-icon" />
          </button>
        </header>

        <div className="balance-section">
          <h1 className="balance-usd">${totalUSD.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h1>
          <p className="balance-btc">≈ {totalBTC} BTC</p>
        </div>

        <div className="action-buttons">
          <div className="action-button">
            <button onClick={() => openModal('send')} className="action-icon-button"><i className="fas fa-arrow-up"></i></button>
            <span>Отправить</span>
          </div>
          <div className="action-button">
            <button onClick={() => openModal('receive')} className="action-icon-button"><i className="fas fa-arrow-down"></i></button>
            <span>Получить</span>
          </div>
          <div className="action-button">
            <button onClick={() => openModal('swap')} className="action-icon-button"><i className="fas fa-exchange-alt"></i></button>
            <span>Обмен</span>
          </div>
        </div>

        <div className="list-header">
          <div className="divider"></div>
          <button className="sort-button" onClick={() => setShowSort(true)}>
            {sortType} <i className="fas fa-chevron-down" style={{ fontSize: '12px' }}></i>
          </button>
          <button className="icon-button" onClick={openFilter}>
            <i className="fas fa-sliders-h"></i>
          </button>
        </div>

        <div className="token-list">
          {tokens.filter(t => t.enabled).map(token => (
            <div key={token.symbol} className="token-item">
              <img src={token.icon} alt={token.name} className="token-icon" />
              <div className="token-info">
                <span className="token-name">{token.name}</span>
                <span className="token-price">${token.price}</span>
              </div>
              <div className="token-balance">
                <span className="token-balance-usd">${token.balanceUSD}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

const TransactionsScreen = () => {
  const [activeTab, setActiveTab] = useState('Все');

  const allTransactions = [
    { id: 1, type: 'получено', details: 'Получено от 0x12...aBcd', amountToken: '+0.05 BTC', amountUSD: '+3,406.12', date: '2025-09-15' },
    { id: 2, type: 'отправлено', details: 'Отправлено на 0x98...fGhI', amountToken: '-1.2 ETH', amountUSD: '-4,546.94', date: '2025-09-14' },
    { id: 3, type: 'обмен', details: 'Обмен ETH на BTC', amountToken: '+0.01 BTC', amountUSD: '+681.23', date: '2025-09-13' },
    { id: 4, type: 'разрешение', details: 'Разрешение для Uniswap', amountToken: 'USDT', amountUSD: 'Неограниченно', date: '2025-09-12' },
    { id: 5, type: 'получено', details: 'Получено от 0x56...jKlM', amountToken: '+500 USDT', amountUSD: '+500.00', date: '2025-09-11' },
  ];

  const filteredTransactions = allTransactions.filter(tx => {
    if (activeTab === 'Все') return true;
    const tab_lower = activeTab.charAt(0).toLowerCase() + activeTab.slice(1);
    return tx.type === tab_lower;
  });

  const getIconForType = (type) => {
    switch (type) {
      case 'получено': return 'fa-arrow-down';
      case 'отправлено': return 'fa-arrow-up';
      case 'обмен': return 'fa-exchange-alt';
      case 'разрешение': return 'fa-check-circle';
      default: return 'fa-question-circle';
    }
  };

  return (
    <div className="screen-content">
      <header className="app-header-centered">
        <h2 className="page-title">Транзакции</h2>
        <button className="icon-button"><i className="fas fa-filter"></i></button>
      </header>
      <div className="horizontal-scroll-menu">
        {['Все', 'Получено', 'Отправлено', 'Обмены', 'Разрешения'].map(tab => (
          <button 
            key={tab} 
            className={`scroll-menu-item ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="transaction-list">
        {filteredTransactions.length > 0 ? (
          filteredTransactions.map(tx => (
            <div key={tx.id} className="transaction-item">
              <div className={`transaction-icon-container type-${tx.type}`}>
                  <i className={`fas ${getIconForType(tx.type)}`}></i>
              </div>
              <div className="transaction-details">
                <span className="transaction-primary-text">{tx.details}</span>
                <span className="transaction-secondary-text">{tx.date}</span>
              </div>
              <div className="transaction-amount">
                <span className={`transaction-primary-text amount-${tx.type}`}>{tx.amountToken}</span>
                <span className="transaction-secondary-text">{tx.amountUSD}</span>
              </div>
            </div>
          ))
        ) : (
          <div className="placeholder-text">Нет транзакций в этой категории.</div>
        )}
      </div>
    </div>
  );
};

const SettingsScreen = () => {
  const settingsSections = [
    { items: [ { label: 'Кошельки', icon: 'fa-wallet' }, { label: 'Резерв. копирование', icon: 'fa-save' }, { label: 'WalletConnect', icon: 'fa-link' } ] },
    { items: [ { label: 'Безопасность', icon: 'fa-shield-alt' }, { label: 'Контакты', icon: 'fa-address-book' } ] },
    { items: [ { label: 'Базовая валюта', icon: 'fa-dollar-sign' }, { label: 'Язык', icon: 'fa-language' } ] },
    { title: 'Сообщество', items: [ { label: 'Свяжитесь с нами', icon: 'fa-envelope' }, { label: 'Телеграм', icon: 'fab fa-telegram-plane' }, { label: 'Твиттер', icon: 'fab fa-twitter' }, { label: 'Веб-сайт', icon: 'fa-globe' } ] }
  ];

  return (
    <div className="screen-content">
      <header className="app-header-left">
        <h2 className="page-title-left">Настройки</h2>
      </header>
      <div className="settings-list">
        {settingsSections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="settings-section">
            {section.title && <h3 className="settings-section-title">{section.title}</h3>}
            {section.items.map((item, itemIndex) => (
              <button key={itemIndex} className="settings-item">
                <i className={`settings-item-icon ${item.icon.startsWith('fab') ? 'fab' : 'fas'} ${item.icon}`}></i>
                <span className="settings-item-label">{item.label}</span>
                <i className="fas fa-chevron-right settings-item-chevron"></i>
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

function App() {
  const [activeScreen, setActiveScreen] = useState('balance');
  const [modalState, setModalState] = useState({ isOpen: false, type: null });

  const openModal = (type) => setModalState({ isOpen: true, type });
  const closeModal = () => setModalState({ isOpen: false, type: null });

  const renderScreen = () => {
    switch (activeScreen) {
      case 'transactions': return <TransactionsScreen />;
      case 'settings': return <SettingsScreen />;
      case 'balance':
      default: return <BalanceScreen openModal={openModal} openFilter={() => openModal('filter')} />;
    }
  };

  return (
    <div className="app-container">
      <main className="main-content">
        {renderScreen()}
      </main>
      <div className="footer-wrapper">
        <footer className="bottom-nav">
          <button className={`nav-button ${activeScreen === 'balance' ? 'active' : ''}`} onClick={() => setActiveScreen('balance')}><i className="fas fa-wallet"></i><span>Баланс</span></button>
          <button className={`nav-button ${activeScreen === 'transactions' ? 'active' : ''}`} onClick={() => setActiveScreen('transactions')}><i className="fas fa-history"></i><span>Транзакции</span></button>
          <button className={`nav-button ${activeScreen === 'settings' ? 'active' : ''}`} onClick={() => setActiveScreen('settings')}><i className="fas fa-cog"></i><span>Настройки</span></button>
        </footer>
      </div>
      <ActionModal modalState={modalState} closeModal={closeModal} />
      <FilterPanel show={modalState.isOpen && modalState.type === 'filter'} onClose={closeModal} />
    </div>
  );
}

export default App;
