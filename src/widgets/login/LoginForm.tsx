import { type ChangeEvent, type FormEvent, useState } from 'react';
import { z } from 'zod';
import CircleCheckFilledIcon from '@/assets/icons/multicolor/CircleCheckFilled.svg?react';
import Logo from '@/assets/images/Logo.svg';
import { SolidButton } from '@/components/SolidButton';
import { TextField } from '@/components/TextField';
import { useLogin } from '@/hooks/mutations/auth/useLogin';
import { cn } from '@/utils/cn';

const emailSchema = z.email();

type FieldState = 'default' | 'error';

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailState, setEmailState] = useState<FieldState>('default');
  const [autoLogin, setAutoLogin] = useState(false);
  const { mutate: login, isPending } = useLogin();

  const isFormFilled = email.length > 0 && password.length > 0;

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    setEmailState('default');
  };

  const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const isEmailValid = emailSchema.safeParse(email).success;
    setEmailState(isEmailValid ? 'default' : 'error');
    if (!isEmailValid) return;

    login(
      { lgUserId: email, password, autoLogin },
      { onError: () => alert('아이디 또는 비밀번호가 잘못되었습니다.') }
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-background-normal relative flex w-[513px] flex-col gap-13 rounded-2xl p-8"
    >
      <div className="flex w-full flex-col gap-8">
        <div className="flex w-full flex-col gap-4">
          <img src={Logo} alt="LG" className="h-11 w-25.25" />
          <div className="text-display-6 text-foreground-secondary">
            <p>안녕하세요</p>
            <p>MY LG ID입니다</p>
          </div>
        </div>
        <div className="flex w-full flex-col gap-5">
          <div className="flex w-full flex-col gap-2">
            <label
              htmlFor="login-email"
              className="text-title-4 text-foreground-secondary"
            >
              이메일
            </label>
            <div className="flex w-full flex-col gap-1.5">
              <TextField
                id="login-email"
                type="email"
                autoComplete="username"
                size="S"
                icon={false}
                state={emailState}
                value={email}
                onChange={handleEmailChange}
                placeholder="example@gmail.com"
                containerClassName="h-12 w-full"
              />
              {emailState === 'error' && (
                <p className="text-body-5 text-foreground-primary">
                  형식에 맞는 이메일을 사용해 주세요
                </p>
              )}
            </div>
          </div>
          <div className="flex w-full flex-col gap-2">
            <label
              htmlFor="login-password"
              className="text-title-4 text-foreground-secondary"
            >
              비밀번호
            </label>
            <TextField
              id="login-password"
              passwordToggle
              autoComplete="current-password"
              size="S"
              value={password}
              onChange={handlePasswordChange}
              placeholder="********"
              containerClassName="h-12 w-full"
            />
          </div>
        </div>
      </div>
      <div className="flex w-full flex-col gap-4">
        <div className="flex w-full items-center justify-between">
          <button
            type="button"
            onClick={() => setAutoLogin((prev) => !prev)}
            className={cn(
              'text-body-4 flex items-center gap-2 hover:cursor-pointer',
              autoLogin ? 'text-foreground-primary' : 'text-foreground-tetiary'
            )}
          >
            <CircleCheckFilledIcon aria-hidden="true" className="size-6" />
            자동 로그인
          </button>
          <p
            // 비밀번호 찾기 페이지 미구현 — 페이지 추가되면 onClick 연결 필요
            onClick={() => {}}
            className="text-body-5 text-foreground-secondary-lighter underline hover:cursor-pointer"
          >
            비밀번호를 잊으셨나요?
          </p>
        </div>
        <SolidButton
          type="submit"
          size="L"
          variant="primary"
          leftIcon={false}
          rightIcon={false}
          disabled={!isFormFilled || isPending}
        >
          로그인
        </SolidButton>
      </div>
    </form>
  );
}
