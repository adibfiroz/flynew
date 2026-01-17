
import ClientOnly from '@/components/ClientOnly';
import HomeClient from '@/components/home-client';

const App = () => {

  const clientId = process.env.clientId!
  const clientSecret = process.env.clientSecret!
  const baseUrl = process.env.baseUrl!

  return (
    <ClientOnly>
      <HomeClient
        clientId={clientId}
        clientSecret={clientSecret}
        baseUrl={baseUrl}
      />
    </ClientOnly>
  );
};

export default App;