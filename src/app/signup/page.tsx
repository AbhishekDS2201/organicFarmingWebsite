import AuthForm from '../../components/AuthForm';

export default function SignupPage() {
  return (
    <main className="container fade-in" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <AuthForm type="signup" />
    </main>
  );
}
