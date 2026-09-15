import LgWatermarkIcon from '@/assets/icons/LgWatermark.svg?react';
import { LoginForm } from '@/widgets/login/LoginForm';

export function LoginPage() {
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden">
      <LgWatermarkIcon
        aria-hidden="true"
        className="pointer-events-none absolute -right-58 -bottom-110 h-[120%] w-auto opacity-2 mix-blend-multiply"
      />
      <LoginForm />
    </div>
  );
}
