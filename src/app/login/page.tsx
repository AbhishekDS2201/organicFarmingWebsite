import AuthForm from '../../components/AuthForm';

export default function LoginPage() {
  return (
    <main className="container fade-in" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <AuthForm type="login" />
    </main>
  );
}
