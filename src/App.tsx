import { useState, useEffect } from 'react';
import './App.css';
import { Logger } from './patterns/Logger';
import { NotificationFactory } from './patterns/NotificationFactory';
import type { NotificationType } from './patterns/NotificationFactory';
import { UserBuilder } from './patterns/UserBuilder';
import { ApiAdapter } from './patterns/ApiAdapter';
import { DataHandler, AuthDecorator, LoggingDecorator } from './patterns/AuthDecorator';

function App() {
  // Singleton Logger
  const [logMessage, setLogMessage] = useState('');
  const [logs, setLogs] = useState<string[]>([]);
  const logger = Logger.getInstance();

  // Notification Factory
  const [notifType, setNotifType] = useState<NotificationType>('EMAIL');
  const [notifContent, setNotifContent] = useState('');
  const [lastNotification, setLastNotification] = useState('');

  // User Builder
  const [userForm, setUserForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    age: '',
    address: ''
  });
  const [builtUser, setBuiltUser] = useState<string>('');

  // Structural Patterns
  const [adapterResult, setAdapterResult] = useState('');
  const [authStatus, setAuthStatus] = useState(false);
  const [decoratorResult, setDecoratorResult] = useState('');

  useEffect(() => {
    // Poll logs from the singleton
    const interval = setInterval(() => {
      setLogs([...logger.getLogs()].reverse());
    }, 500);
    return () => clearInterval(interval);
  }, [logger]);

  const handleLog = () => {
    if (logMessage) {
      logger.log(logMessage);
      setLogMessage('');
    }
  };

  const handleSendNotification = () => {
    if (notifContent) {
      const notification = NotificationFactory.createNotification(notifType);
      const result = notification.send(notifContent);
      setLastNotification(result);
      logger.log(`Created ${notifType} notification`);
    }
  };

  const handleBuildUser = () => {
    const builder = new UserBuilder();
    if (userForm.firstName) builder.setFirstName(userForm.firstName);
    if (userForm.lastName) builder.setLastName(userForm.lastName);
    if (userForm.email) builder.setEmail(userForm.email);
    if (userForm.age) builder.setAge(parseInt(userForm.age));
    if (userForm.address) builder.setAddress(userForm.address);

    const user = builder.build();
    setBuiltUser(user.toString());
    logger.log(`Built User: ${user.firstName || 'Anonymous'}`);
  };

  const handleAdapterCall = async () => {
    const adapter = new ApiAdapter();
    const result = await adapter.fetchJson('https://api.modern-system.com/getUserData');
    setAdapterResult(JSON.stringify(result, null, 2));
    logger.log('Adapter: Legacy XML -> Modern JSON');
  };

  const handleDecoratorCall = () => {
    let handler = new DataHandler();
    handler = new LoggingDecorator(handler);
    const authHandler = new AuthDecorator(handler, authStatus);
    
    const result = authHandler.handle("Secure Data Access");
    setDecoratorResult(result);
    logger.log(`Auth Decorator invoked (Authenticated: ${authStatus})`);
  };

  return (
    <div className="app-container">
      <header>
        <h1>PatternLabs</h1>
        <p className="subtitle">
          An interactive laboratory for exploring Creational and Structural design patterns in modern TypeScript.
        </p>
      </header>
      
      <div className="dashboard">
        {/* Singleton Logger Card */}
        <section className="card">
          <span className="badge">Creational</span>
          <h2>Singleton Logger</h2>
          <p className="description">Ensures a single instance of the logging engine exists globally.</p>
          <div className="input-container">
            <input 
              type="text" 
              placeholder="Track a custom event..." 
              value={logMessage}
              onChange={(e) => setLogMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleLog()}
            />
            <button onClick={handleLog}>Submit to Singleton</button>
          </div>
          <div className="log-viewer">
            {logs.length === 0 ? <div className="log-entry">Waiting for events...</div> : logs.map((log, i) => (
              <div key={i} className="log-entry">{log}</div>
            ))}
          </div>
          <button className="secondary" onClick={() => logger.clearLogs()}>
            Reset Logger Memory
          </button>
        </section>

        {/* Factory Card */}
        <section className="card">
          <span className="badge">Creational</span>
          <h2>Notification Factory</h2>
          <p className="description">Decouples object creation from implementation logic.</p>
          <div className="input-container">
            <select value={notifType} onChange={(e) => setNotifType(e.target.value as NotificationType)}>
              <option value="EMAIL">📧 Email Service</option>
              <option value="SMS">💬 SMS Gateway</option>
              <option value="PUSH">🔔 Push Protocol</option>
            </select>
            <input 
              type="text" 
              placeholder="Enter message text..." 
              value={notifContent}
              onChange={(e) => setNotifContent(e.target.value)}
            />
            <button onClick={handleSendNotification}>Dispatch via Factory</button>
          </div>
          {lastNotification && (
            <div className="result-overlay">
              <strong>Factory Output:</strong>
              <p>{lastNotification}</p>
            </div>
          )}
        </section>

        {/* Builder Card */}
        <section className="card">
          <span className="badge">Creational</span>
          <h2>Complex Builder</h2>
          <p className="description">Constructs complex objects step-by-step with optional parameters.</p>
          <div className="input-container" style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px'}}>
            <input 
              placeholder="First Name" 
              value={userForm.firstName}
              onChange={(e) => setUserForm({...userForm, firstName: e.target.value})}
              style={{gridColumn: '1 / span 1'}}
            />
            <input 
              placeholder="Last Name" 
              value={userForm.lastName}
              onChange={(e) => setUserForm({...userForm, lastName: e.target.value})}
              style={{gridColumn: '2 / span 1'}}
            />
            <input 
              placeholder="Email Address" 
              value={userForm.email}
              onChange={(e) => setUserForm({...userForm, email: e.target.value})}
              style={{gridColumn: '1 / span 2'}}
            />
          </div>
          <button onClick={handleBuildUser}>Generate Object</button>
          {builtUser && (
            <div className="result-overlay">
              <strong>Builder Result:</strong>
              <pre style={{fontSize: '0.8rem', marginTop: '5px'}}>{builtUser}</pre>
            </div>
          )}
        </section>

        {/* Adapter Card */}
        <section className="card">
          <span className="badge">Structural</span>
          <h2>Legacy Adapter</h2>
          <p className="description">Translates legacy XML data streams into modern JSON standards.</p>
          <button onClick={handleAdapterCall}>Interface with Legacy API</button>
          {adapterResult && (
            <div className="result-overlay">
              <strong>Adapter Translation:</strong>
              <pre style={{fontSize: '0.8rem', marginTop: '5px'}}>{adapterResult}</pre>
            </div>
          )}
        </section>

        {/* Decorator Card */}
        <section className="card">
          <span className="badge">Structural</span>
          <h2>Handler Decorator</h2>
          <p className="description">Extends functionality dynamically at runtime through composition.</p>
          <div className="input-container">
            <div style={{display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(255,255,255,0.05)', padding: '0.8rem', borderRadius: '1rem'}}>
              <input 
                type="checkbox" 
                id="auth-toggle" 
                checked={authStatus} 
                onChange={(e) => setAuthStatus(e.target.checked)} 
                style={{width: '20px', height: '20px', margin: 0, cursor: 'pointer'}}
              />
              <label htmlFor="auth-toggle" style={{cursor: 'pointer', fontSize: '0.9rem', fontWeight: 500}}>
                Simulate Authentication Success
              </label>
            </div>
            <button onClick={handleDecoratorCall}>Process Secured Request</button>
          </div>
          {decoratorResult && (
            <div className="result-overlay" style={{borderLeft: `4px solid ${authStatus ? 'var(--accent-success)' : 'var(--accent-error)'}`}}>
              <strong>Execution Pipeline:</strong>
              <p style={{marginTop: '5px'}}>{decoratorResult}</p>
            </div>
          )}
        </section>
      </div>
      
      <footer style={{textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '2rem'}}>
        Design Patterns Assignment • Built with TypeScript & React
      </footer>
    </div>
  );
}

export default App;
