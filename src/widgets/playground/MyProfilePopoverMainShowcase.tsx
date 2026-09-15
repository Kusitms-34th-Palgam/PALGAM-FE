import { MyProfilePopoverMain } from '@/components/layout/MyProfilePopoverMain';

export function MyProfilePopoverMainShowcase() {
  return (
    <MyProfilePopoverMain
      user={{ name: '황다란', department: '키친솔루션사업부' }}
      onChangeDepartmentClick={() => alert('사업부 변경 클릭됨')}
      onLogoutClick={() => alert('로그아웃 클릭됨')}
    />
  );
}
