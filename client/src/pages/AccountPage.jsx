import React, { useContext, useEffect } from 'react';
import { Context } from '../context';
import { observer } from 'mobx-react-lite';
import { Button, Container, Tabs, Tab } from 'react-bootstrap';
import AccountList from '../components/AccountList';

const AccountPage = observer(() => {
  const { account } = useContext(Context);

  useEffect(() => {
    account.loadAccounts('instagram'); // По умолчанию загружаем Instagram
  }, []);

  const loadPlatformAccounts = (platform) => {
    account.loadAccounts(platform);
  };

  return (
    <Container>
      <h1 className="my-4">Каталог аккаунтов</h1>
      <Tabs defaultActiveKey="instagram" className="mb-3">
        <Tab 
          eventKey="instagram" 
          title="Instagram" 
          onEnter={() => loadPlatformAccounts('instagram')}
        >
          <AccountList />
        </Tab>
        <Tab 
          eventKey="reddit" 
          title="Reddit" 
          onEnter={() => loadPlatformAccounts('reddit')}
        >
          <AccountList />
        </Tab>
      </Tabs>
    </Container>
  );
});

export default AccountPage;