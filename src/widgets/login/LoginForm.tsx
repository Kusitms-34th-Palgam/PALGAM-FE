import { type ChangeEvent, useState } from 'react';
import { z } from 'zod';
import CircleCheckFilledIcon from '@/assets/icons/multicolor/CircleCheckFilled.svg?react';
import Logo from '@/assets/images/Logo.svg';
import { SolidButton } from '@/components/SolidButton';
import { TextField } from '@/components/TextField';
import { cn } from '@/utils/cn';

const emailSchema = z.email();

type FieldState = 'default' | 'error';

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailState, setEmailState] = useState<FieldState>('default');
  const [passwordState, setPasswordState] = useState<FieldState>('default');
  const [showEmailError, setShowEmailError] = useState(false);
  const [autoLogin, setAutoLogin] = useState(false);

  const isFormFilled = email.length > 0 && password.length > 0;

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    setEmailState('default');
    setShowEmailError(false);
  };

  const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    setPasswordState('default');
  };

  const handleLoginClick = () => {
    const isEmailValid = emailSchema.safeParse(email).success;
    setEmailState(isEmailValid ? 'default' : 'error');
    setShowEmailError(!isEmailValid);
    setPasswordState(password.length > 0 ? 'default' : 'error');
  };

  return (
    <div className="flex w-[513px] flex-col gap-13 rounded-2xl p-8">
      <div className="flex w-full flex-col gap-8">
        <div className="flex w-full flex-col gap-4">
          <img src={Logo} alt="LG" className="h-[44.083px] w-[100.503px]" />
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
                size="S"
                icon={false}
                state={emailState}
                value={email}
                onChange={handleEmailChange}
                placeholder="example@gmail.com"
                containerClassName="h-12 w-full"
              />
              {showEmailError && (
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
              size="S"
              state={passwordState}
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
          size="L"
          variant="primary"
          leftIcon={false}
          rightIcon={false}
          onClick={handleLoginClick}
          className={
            isFormFilled
              ? undefined
              : 'bg-background-tetiary-darker hover:bg-background-tetiary-darker'
          }
        >
          로그인
        </SolidButton>
      </div>
    </div>
  );
}
