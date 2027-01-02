/* ==========================================================================
   MonthlyStatement — Full Tri-Lingual Internationalization (MY / EN / KO)
   Lossless live translator preserving user data while translating all UI.
   ========================================================================== */
(() => {
  const SUPPORTED = ['my', 'en', 'ko'];
  let currentLang = 'my';
  try {
    const saved = localStorage.getItem('ms_lang');
    if (SUPPORTED.includes(saved)) currentLang = saved;
  } catch (e) {}

  // Exact Phrase Dictionary: Canonical Burmese -> [English, Korean]
  const DICT = {
    // App Title, Splash, Welcome & Auth
    'MonthlyStatement — လစဉ်ငွေစာရင်း': ['MonthlyStatement — Monthly Ledger', 'MonthlyStatement — 월간 회계장부'],
    'လစဉ်ငွေစာရင်း စီမံခန့်ခွဲမှု': ['Monthly Accounting & Statements', '월간 회계 및 명세서 관리'],
    'ကျော်မည်': ['Skip', '건너뛰기'],
    'ရှေ့ဆက်မည်': ['Next', '다음'],
    'စတင်အသုံးပြုမည်': ['Get Started', '시작하기'],
    'App သို့ ပြန်သွားမည်': ['Back to App', '앱으로 돌아가기'],
    'မည်သူမဆို Project ဖန်တီးပြီး': ['Anyone can create a Project', '누구나 프로젝트를 만들고'],
    'Admin နှင့် Member များ စီမံခန့်ခွဲပါ': ['Manage Admins & Members', '관리자와 멤버를 관리하세요'],
    'Project ဖန်တီးသူက Admin ဖြစ်ပြီး အခြား Admin ၃ ဦးအထက် ထပ်ခန့်နိုင်သလို အခြား User များက Project အမည်ရှာ၍ Member Request ပို့ဝင်နိုင်ပါသည်။': [
      'The creator becomes Admin and can appoint 3+ Admins, while other users can search by Project name and send Member Requests.',
      '프로젝트 생성자가 관리자가 되며 3명 이상의 관리자를 추가할 수 있습니다. 다른 사용자는 프로젝트 이름으로 검색해 가입을 요청할 수 있습니다.'
    ],
    'ကိုယ်ပိုင် Project ဖန်တီး / အခြား Project ရှာဝင်': ['Create your own or search & join Projects', '내 프로젝트 생성 / 다른 프로젝트 검색 가입'],
    'ဖန်တီးသူက Admin · Admin ၃ ဦး+ ထပ်ခန့်နိုင်': ['Creator is Admin · Appoint 3+ Admins', '생성자가 관리자 · 관리자 3명+ 지정 가능'],
    'Member Report ဝင်တိုင်း': ['Whenever a Member sends a Report', '멤버가 보고서를 보낼 때마다'],
    'Notification ပြပြီး Sheet ထဲဖြည့်': ['Get Notified & Fill the Sheet', '알림 받고 시트에 바로 입력'],
    'Project အလိုက် Messenger Chat မှ Report ပို့နိုင်ပြီး Admin များက Member ID/အမည်နှင့် ချိတ်ဆက်ကာ စာရင်းများကို ချက်ချင်း Update လုပ်နိုင်ပါသည်။': [
      'Members send payment reports via Project Messenger Chat, and Admins map Member IDs/Names and update the Sheet instantly.',
      '프로젝트별 메신저 채팅으로 송금 보고를 보내면 관리자가 멤버 ID/이름과 연결해 시트를 즉시 업데이트할 수 있습니다.'
    ],
    'Report ဝင်လျှင် Notification တက်': ['Instant Notification on new Reports', '새 보고서 도착 시 실시간 알림'],
    'Slip ပုံ + ပမာဏ ချက်ချင်း အသိပေး': ['Slip photo & amount alert immediately', '영수증 사진 및 금액 즉시 알림'],
    'Admin တစ်ချက်နှိပ် Sheet ထဲဖြည့်': ['1-tap Admin fill into Sheet', '관리자 원탭으로 시트 입력'],
    'Chat Report မှ စာရင်းထဲ တိုက်ရိုက်ကူး': ['Copy directly from Chat Report to Sheet', '채팅 보고서에서 장부로 바로 복사'],
    'Member ID ↔ Name ချိတ်ဆက်': ['Link Member ID ↔ Name', '멤버 ID ↔ 이름 연결'],
    'Admin က Sheet ထဲ တိုက်ရိုက် Update လုပ်နိုင်': ['Admins update Sheet rows directly', '관리자가 시트를 직접 업데이트'],
    'လှပသော A4 Slip Sheet': ['Clean A4 Slip Sheets', '깔끔한 A4 명세서 시트'],
    'PDF & JPEG တစ်ချက်နှိပ် ထုတ်': ['1-Tap PDF & JPEG Export', '원탭 PDF & JPEG 내보내기'],
    'Admin ရော Member ပါ လစဉ်နှင့် တစ်နှစ်စာ Slip Sheet များကို ကြည့်ရှု၊ Comment ရေး၊ ကြည်လင်သော A4 ဖိုင်အဖြစ် Save & Share လုပ်နိုင်ပါသည်။': [
      'View monthly & yearly Slip Sheets, write comments, and export crisp A4 PDF/JPEG files with ease.',
      '월간 및 연간 명세서 시트를 확인하고 댓글을 남기며 선명한 A4 PDF/JPEG 파일로 저장·공유할 수 있습니다.'
    ],
    'သင့်စာရင်းများကို Cloud တွင် လုံခြုံစွာ သိမ်းဆည်းပါ': ['Keep your statements safely synced in the Cloud', '장부 데이터를 클라우드에 안전하게 보관하세요'],
    'အကောင့်ဝင်မည်': ['Sign In', '로그인'],
    'အကောင့်အသစ်': ['Sign Up', '회원가입'],
    'အကောင့်အသစ် ဖွင့်မည်': ['Create Account', '계정 만들기'],
    'Email လိပ်စာ': ['Email Address', '이메일 주소'],
    'Password (အနည်းဆုံး ၆ လုံး)': ['Password (min 6 characters)', '비밀번호 (최소 6자)'],
    'သို့မဟုတ်': ['or', '또는'],
    'Google (Gmail) ဖြင့် ဝင်မည်': ['Continue with Google (Gmail)', 'Google(Gmail)로 계속하기'],
    'Facebook ဖြင့် ဝင်မည်': ['Continue with Facebook', 'Facebook으로 계속하기'],
    'Password မေ့နေပါသလား?': ['Forgot Password?', '비밀번호를 잊으셨나요?'],
    'မိတ်ဆက်ကြည့်မည်': ['View Intro', '소개 다시 보기'],

    // Topbar & Side Menu Drawer
    'Menu ဖွင့်ရန်': ['Open Menu', '메뉴 열기'],
    'Project ရွေး / ရှာရန်': ['Select / Search Project', '프로젝트 선택 / 검색'],
    'ပြန်ယူမည်': ['Undo', '실행 취소'],
    'Light / Dark ပြောင်းရန်': ['Switch Light / Dark', '라이트 / 다크 전환'],
    'လက်ရှိ Project': ['Current Project', '현재 프로젝트'],
    'ပြောင်း': ['Switch', '변경'],
    'အဖွဲ့ဝင်များ': ['Members', '멤버'],
    'ID / အမည်၊ Request နှင့် Leave': ['ID / Name, Requests & Leave', 'ID / 이름, 요청 및 탈퇴'],
    'စာရင်း': ['Statements', '장부'],
    'လစဉ် Slip Sheet နှင့် Card': ['Monthly Slip Sheet & Cards', '월간 명세서 및 카드'],
    'နှစ်ချုပ်': ['Yearly', '연간 요약'],
    'တစ်နှစ်တာ အနှစ်ချုပ် & ဇယား': ['Annual Summary & Chart', '연간 합계 및 차트'],
    'ငွေလွှဲ Report နှင့် Messenger': ['Payment Reports & Messenger', '송금 보고 및 메신저'],
    'ထုတ်ယူ': ['Export', '내보내기'],
    'A4 PDF / JPEG / Share': ['A4 PDF / JPEG / Share', 'A4 PDF / JPEG / 공유'],
    'ဆက်တင်': ['Settings', '설정'],
    'Project Profile၊ Sheet & Theme': ['Project Profile, Sheet & Theme', '프로젝트 프로필, 시트 및 테마'],
    '🔍 Project ရှာ & Member Request ပို့': ['🔍 Search & Join a Project', '🔍 프로젝트 검색 및 가입 요청'],
    'ဘာသာစကား (Language)': ['Language', '언어 (Language)'],
    '🌐 ဘာသာစကား (Language)': ['🌐 Language', '🌐 언어'],

    // Banners & No-Project Hub
    'Multi-Project & Member Request ဖွင့်ရန် Firestore Rules Update လုပ်ပါ': ['Update Firestore Rules for Multi-Project & Requests', '멀티 프로젝트용 Firestore 규칙 업데이트 필요'],
    'Firebase Console → Firestore Database → Rules တွင် v4 Rules အသစ် ထည့်ပြီး Publish နှိပ်ပါ။': ['Paste the v4 Rules into Firebase Console → Firestore Database → Rules and click Publish.', 'Firebase 콘솔 → Firestore Database → Rules에 v4 규칙을 붙여넣고 게시하세요.'],
    'Rules Copy ကူးမည်': ['Copy Rules', '규칙 복사'],
    'ကြည့်မည်': ['View', '보기'],
    'အဖွဲ့ဝင်အသစ် Request ရှိနေပါသည်': ['New Member Request Pending', '새 멤버 요청이 있습니다'],
    'အဖွဲ့ဝင်များ စာမျက်နှာတွင် စစ်ဆေးပြီး လက်ခံ / ငြင်းပယ်နိုင်ပါသည်။': ['Review and approve or reject in the Members page.', '멤버 페이지에서 확인 후 승인 또는 거절할 수 있습니다.'],
    'အဖွဲ့ဝင်များ စာမျက်နှာ ဖွင့်မည်': ['Open Members Page', '멤버 페이지 열기'],
    '⚠️ Project ဖျက်ရန် အဆိုပြုချက် ရှိနေပါသည်': ['⚠️ Project Deletion Proposal Pending', '⚠️ 프로젝트 삭제 요청 대기 중'],
    'အခြား Admin တစ်ဦး ထပ်မံထောက်ခံမှသာ Project အပြီးတိုင် ပျက်သွားပါမည်။': ['Another Admin must confirm before the Project is deleted.', '다른 관리자가 확인해야 프로젝트가 삭제됩니다.'],
    'စစ်ဆေးပြီး ထောက်ခံ / ပယ်ဖျက်မည်': ['Review & Confirm / Cancel', '확인 / 취소하기'],
    'Project ဖန်တီးပါ သို့မဟုတ် ရှာဖွေဝင်ရောက်ပါ': ['Create or Join a Project', '프로젝트를 만들거나 참여하세요'],
    'ကိုယ်တိုင် Project အသစ်ဖန်တီးပါက သင်သည် ထို Project ၏ Admin ဖြစ်လာပါမည်။ အခြား Project များသို့လည်း အမည်ရှာ၍ Member Request ပို့နိုင်ပါသည်။': [
      'Creating a new Project makes you its Admin. You can also search existing Projects and send a Member Request.',
      '새 프로젝트를 만들면 관리자가 됩니다. 다른 프로젝트 이름을 검색해 멤버 가입을 요청할 수도 있습니다.'
    ],
    'Project အသစ်အမည်': ['New Project Name', '새 프로젝트 이름'],
    'ဖန်တီးမည်': ['Create', '만들기'],
    '🔍 Project အမည်ရှာပြီး Member Request ပို့မည်': ['🔍 Search Project & Send Member Request', '🔍 프로젝트 검색 및 멤버 요청 보내기'],
    '🗑️ ဖျက်ထားသော Project များ ပြန်ရှာ / ပြန်ယူမည် (': ['🗑️ Recover Deleted Projects (', '🗑️ 삭제된 프로젝트 복구 ('],

    // Statement Tab & Cards & Sheet
    'လစဉ်ငွေစာရင်း': ['Monthly Statement', '월간 명세서'],
    '0 ဦး': ['0 entries', '0명'],
    '0 ကြိမ်': ['0 entries', '0건'],
    'အတန်းသစ် ထည့်ရန်': ['Add New Row', '새 항목 추가'],
    '+ အတန်းသစ် ထည့်ရန်': ['+ Add New Row', '+ 새 항목 추가'],
    'ငွေလွှဲ Report ပို့မည်': ['Send Payment Report', '송금 보고 보내기'],
    'Save / Share': ['Save / Share', '저장 / 공유'],
    'Sheet ဇယား': ['Sheet Table', '시트 표'],
    'Card စာရင်း': ['Card List', '카드 목록'],
    'စုစုပေါင်း ပြန်ပြ': ['Restore Totals', '합계 다시 표시'],
    'ကြည့်ရှုရန်သာ': ['View Only', '보기 전용'],
    'Member icon ကိုနှိပ်၍ ထိုသူ၏ လစဉ် / တစ်နှစ်စာ Slip Sheet ထုတ်ယူနိုင်ပါသည်': ['Tap a member icon to export their monthly or yearly Slip Sheet', '멤버 아이콘을 눌러 해당 멤버의 월간/연간 명세서를 내보낼 수 있습니다'],
    'Member icon ကိုနှိပ်၍ ထိုသူ၏ လစဉ် / တစ်နှစ်စာ စာရင်းကို ကြည့်ရှုနိုင်ပါသည်': ['Tap a member icon to view their monthly or yearly statement', '멤버 아이콘을 눌러 해당 멤버의 월간/연간 내역을 볼 수 있습니다'],
    'အကွက်ကိုနှိပ်ပြီး တိုက်ရိုက်ပြင်နိုင် · ဖိထားပြီး အစီအစဉ်ရွှေ့/ဖျက်နိုင်': ['Tap any cell to edit · Long-press to reorder or delete', '셀을 눌러 바로 편집 · 길게 눌러 순서 변경 또는 삭제'],
    'Project Admin တင်ထားသော လစဉ်စာရင်း (ကြည့်ရှုရန်နှင့် Comment ရေးရန်သာ)': ['Monthly statement posted by Project Admin (View & Comment only)', '프로젝트 관리자가 게시한 월간 장부 (보기 및 댓글 전용)'],
    'မှတ်ချက်များ (Comments)': ['Comments', '댓글'],
    'မှတ်ချက် မရှိသေးပါ။': ['No comments yet.', '아직 댓글이 없습니다.'],
    'ဒီလစာရင်းအတွက် Comment ရေးရန်…': ['Write a comment for this month…', '이번 달 장부에 댓글 남기기…'],
    'ပို့မည်': ['Send', '보내기'],
    'စဉ်': ['No.', '번호'],
    'အမည်': ['Name', '이름'],
    'ပမာဏ': ['Amount', '금액'],
    'ရက်စွဲ': ['Date', '날짜'],
    'မှတ်ချက်': ['Note', '메모'],
    'စုစုပေါင်း': ['Total', '합계'],
    'တစ်နှစ်စာ စုစုပေါင်း': ['Annual Total', '연간 합계'],
    'လ': ['Month', '월'],
    'အရေအတွက်': ['Count', '건수'],
    'စာရင်း မရှိသေးပါ။': ['No entries yet.', '아직 내역이 없습니다.'],
    'ရှေ့လမှ ကူးယူထားသည်': ['Carried forward from previous month', '전달에서 이월됨'],
    'ပြင်ဆင်ရန် နှိပ်ပါ': ['Tap to edit', '눌러서 편집'],
    'Slip Sheet ကြည့်ရန် နှိပ်ပါ': ['Tap to view Slip Sheet', '눌러서 명세서 보기'],
    'တစ်ဦးချင်း Slip Sheet ထုတ်ရန်': ['Individual Slip Sheet', '개인 명세서 보기'],

    // Yearly Tab
    '2027 တစ်နှစ်တာ အနှစ်ချုပ်': ['2027 Yearly Summary', '2027년 연간 요약'],
    'တစ်နှစ်စာ Sheet ထုတ်ယူမည်': ['Export Yearly Sheet', '연간 시트 내보내기'],
    'လအလိုက် နှိုင်းယှဉ်ချက်': ['Monthly Comparison', '월별 비교'],

    // Chat Tab
    'အများသုံး Report': ['General Report', '전체 보고방'],
    'အများသုံး Report & Chat': ['General Report & Chat', '전체 보고 및 채팅'],
    'Member များ ငွေလွှဲ Report ပို့ပြီး Admin များ Sheet ထဲဖြည့်နိုင်သည်': ['Members send payment reports and Admins fill them into the Sheet', '멤버가 송금 보고를 보내면 관리자가 시트에 입력합니다'],
    'ဒီ Project ၏ Admin များသာ မြင်ရသော သီးသန့်ခန်း': ['Private room visible only to Project Admins', '프로젝트 관리자만 볼 수 있는 비공개 채팅방'],
    '+ Report ပို့': ['+ Report', '+ 보고'],
    'Project တစ်ခုရွေးပြီး စကားပြောခန်း ဖွင့်ပါ။': ['Select a Project to open chat.', '채팅을 열려면 프로젝트를 선택하세요.'],
    'Slip ပုံ တွဲထားသည်': ['Slip photo attached', '영수증 사진 첨부됨'],
    'ဖယ်မည်': ['Remove', '제거'],
    'Slip ပုံ တွဲရန်': ['Attach slip photo', '영수증 사진 첨부'],
    'မက်ဆေ့ချ် သို့မဟုတ် Report ရေးရန်…': ['Type a message or report…', '메시지 또는 보고 입력…'],
    'စာများ ဖတ်နေပါတယ်…': ['Loading messages…', '메시지 불러오는 중…'],
    'မက်ဆေ့ချ် မရှိသေးပါ။ စတင်နှုတ်ဆက်ပါ သို့မဟုတ် Report ပို့ပါ။': ['No messages yet. Say hello or send a Payment Report!', '아직 메시지가 없습니다. 인사를 남기거나 송금 보고를 보내세요!'],
    'စကားပြောခန်း မဖွင့်နိုင်သေးပါ။': ['Unable to open chat room.', '채팅방을 열 수 없습니다.'],
    '+ Sheet ထဲဖြည့် / Update လုပ်မည်': ['+ Fill / Update in Sheet', '+ 시트에 입력 / 업데이트'],
    '✓ Sheet ထဲ ဖြည့်ပြီး': ['✓ Recorded in Sheet', '✓ 시트 반영 완료'],
    'ပြင်': ['Edit', '수정'],
    'ဖျက်': ['Delete', '삭제'],
    'ပြင်ထားသည်': ['edited', '수정됨'],
    '📷 Slip Photo ပို့ထားသည်': ['📷 Sent a Slip Photo', '📷 영수증 사진을 보냈습니다'],
    'ဖျောက်မည် (Hide)': ['Hide', '숨기기'],
    'ပြန်ပြမည် (Unhide)': ['Unhide', '표시'],
    'ဖျောက်ထားသည်': ['Hidden', '숨김됨'],

    // Export Tab & Sheet Themes
    'Sheet အမျိုးအစား': ['Sheet Type', '시트 유형'],
    'လစဉ် Slip Sheet': ['Monthly Slip Sheet', '월간 명세서'],
    'တစ်နှစ်စာ အနှစ်ချုပ်': ['Yearly Summary', '연간 요약'],
    'တစ်နှစ်စာ အချုပ်': ['Yearly Summary', '연간 합계'],
    'Slip Sheet နောက်ခံ ဒီဇိုင်း (၁၀ မျိုး)': ['Slip Sheet Background Design (10 Themes)', '명세서 배경 디자인 (10종)'],
    'အကြိုကြည့်ရန်': ['Preview', '미리보기'],
    'Save မလုပ်ခင် Row / Column ဖျောက်ရန်': ['Hide Rows / Columns Before Export', '내보내기 전 행/열 숨기기'],
    'Column (အမှန်ခြစ်ဖြုတ်ရင် ဖျောက်ပါမယ်)': ['Columns (uncheck to hide)', '열 (체크 해제 시 숨김)'],
    'ဖျောက်ထားတဲ့ row ကိုလည်း စုစုပေါင်းမှာ ထည့်တွက်မည်': ['Include hidden rows in totals', '숨긴 행도 합계에 포함'],
    'အားလုံး ပြန်ပြမည်': ['Show All Again', '모두 다시 표시'],
    'A4 ဖိုင်အဖြစ် သိမ်းဆည်း / မျှဝေရန်': ['Save / Share as A4 File', 'A4 파일로 저장 / 공유'],
    'PDF သိမ်းမည်': ['Save PDF', 'PDF 저장'],
    'JPEG သိမ်းမည်': ['Save JPEG', 'JPEG 저장'],
    'နှစ်ခုလုံး သိမ်း': ['Save Both', '둘 다 저장'],
    'Share မျှဝေမည်': ['Share', '공유하기'],
    'A4 Export အကြိုကြည့်ရှုချက် (Live Preview)': ['A4 Export Live Preview', 'A4 내보내기 실시간 미리보기'],
    'မူလ အဖြူ': ['Classic White', '클래식 화이트'],
    'ခရမ်းနု': ['Soft Violet', '소프트 바이올렛'],
    'ရွှေရောင်': ['Royal Gold', '로열 골드'],
    'ကောင်းကင်ပြာ': ['Sky Blue', '스카이 블루'],
    'စိမ်းလန်း': ['Fresh Emerald', '에메랄드'],
    'ပန်းရောင်': ['Rose Pink', '로즈 핑크'],
    'နေဝင်ချိန်': ['Sunset Amber', '선셋 앰버'],
    'ကော်ဖီ': ['Warm Coffee', '웜 커피'],
    'အနက်ခေါင်းစီး': ['Obsidian Header', '블랙 헤더'],
    'ညပြာ': ['Midnight Navy', '미드나잇 네이비'],

    // Members Tab
    'အဖွဲ့ဝင် Request များ (Approve / Reject)': ['Join Requests (Approve / Reject)', '가입 요청 (승인 / 거절)'],
    'Leave ခွင့်တောင်းဆိုမှုများ (Yes / No)': ['Leave Requests (Yes / No)', '탈퇴 요청 (승인 / 거절)'],
    'လက်ခံမည် (Approve)': ['Approve', '승인'],
    'ငြင်းမည်': ['Reject', '거절'],
    'Yes (ထွက်ခွင့်ပြု)': ['Yes (Approve Leave)', '예 (탈퇴 승인)'],
    'No (ငြင်းပယ်)': ['No (Reject)', '아니오 (거절)'],
    'အဖွဲ့ဝင်များ (': ['Members (', '멤버 ('],
    'ဦး)': [')', '명)'],
    '🔍 ID သို့မဟုတ် အမည် ရှာရန်…': ['🔍 Search by ID or Name…', '🔍 ID 또는 이름으로 검색…'],
    'အဖွဲ့ဝင်တစ်ဦးချင်းစီပေါ် နှိပ်၍ အသေးစိတ်ကြည့် / စီမံနိုင်ပါသည်။': ['Tap any member to view details or manage.', '멤버를 눌러 상세 정보를 보거나 관리할 수 있습니다.'],
    '+ Email ဖြင့် Admin အသစ် ထည့်ရန်': ['+ Add Admin by Email', '+ 이메일로 새 관리자 추가'],
    'ထည့်မည်': ['Add', '추가'],
    'Project မှ ထွက်မည် (Leave)': ['Leave Project', '프로젝트 나가기'],
    'Project မှ ထွက်မည် (Admin Leave)': ['Leave Project (Admin)', '프로젝트 나가기 (관리자)'],
    'Project မှ ထွက်ခွင့်တောင်းမည် (Leave)': ['Request to Leave Project', '프로젝트 탈퇴 요청'],
    'Leave တောင်းဆိုမှု ပြန်ရုပ်သိမ်းမည်': ['Cancel Leave Request', '탈퇴 요청 취소'],
    '(သင်)': ['(You)', '(나)'],
    'အဖွဲ့ဝင် မရှိသေးပါ။': ['No members yet.', '아직 멤버가 없습니다.'],

    // Settings Tab
    'အသုံးပြုသူ': ['User', '사용자'],
    'ထွက်မည်': ['Sign Out', '로그아웃'],
    'Project Profile Logo': ['Project Profile Logo', '프로젝트 프로필 로고'],
    'App Default Logo ပြန်သုံးမည်': ['Use App Default Logo', '앱 기본 로고 사용'],
    'Logo မထည့်ထားပါက App ၏ Default Logo ဖြင့် Project စာရင်းတွင် ဖော်ပြပါမည်။': ['If no logo is uploaded, the App Default Logo is shown in Project lists.', '로고를 설정하지 않으면 프로젝트 목록에 앱 기본 로고가 표시됩니다.'],
    'Project အမည် ပြောင်းရန်': ['Rename Project', '프로젝트 이름 변경'],
    'Project အမည်အသစ်': ['New Project Name', '새 프로젝트 이름'],
    'သိမ်းမည်': ['Save', '저장'],
    'Project ဖော်ပြမှု (Owner သာ ပြောင်းနိုင်သည်)': ['Project Visibility (Owner Only)', '프로젝트 공개 설정 (소유자 전용)'],
    'Public ဖြစ်သောကြောင့် အခြားသူများက Project အမည်ရှာပြီး Member Request ပို့နိုင်ပါသည်။': ['Public: Others can search this Project and send Member Requests.', '공개: 다른 사용자가 프로젝트를 검색하고 가입을 요청할 수 있습니다.'],
    'Private ဖြစ်သောကြောင့် Project ရှာဖွေမှုတွင် မပေါ်တော့ပါ။ Owner၊ Admin နှင့် ရှိပြီးသား Member များသာ ဝင်သုံးနိုင်ပါမည်။': ['Private: Hidden from search. Only the Owner, Admins, and existing Members have access.', '비공개: 검색에 표시되지 않으며 소유자, 관리자 및 기존 멤버만 이용할 수 있습니다.'],
    'Report / Chat အသစ်ဝင်လျှင် အသံနှင့် Banner ပြမည်': ['Play sound & show banner on new Reports/Chat', '새 보고/채팅 도착 시 알림음 및 배너 표시'],
    'Browser / System Notification ဖွင့်မည်': ['Enable Browser / System Notifications', '브라우저 / 시스템 알림 켜기'],
    '✓ System Notification ဖွင့်ပြီးပါပြီ': ['✓ System Notifications Enabled', '✓ 시스템 알림이 켜졌습니다'],
    'Project များ ဖန်တီး / ရှာဖွေ / ရွေးချယ်': ['Create / Search / Switch Projects', '프로젝트 생성 / 검색 / 전환'],
    'ကျွန်တော့် Project ရွေးရန်': ['Select My Project', '내 프로젝트 선택'],
    '— Project မရွေးရသေးပါ —': ['— No Project Selected —', '— 선택된 프로젝트 없음 —'],
    'Project အသစ်အမည် (ဖန်တီးသူ Admin ဖြစ်မည်)': ['New Project Name (Creator becomes Admin)', '새 프로젝트 이름 (생성자가 관리자)'],
    'Project အသစ်အမည် (ဖန်တီးသူ Admin)': ['New Project Name (Creator = Admin)', '새 프로젝트 이름 (생성자 = 관리자)'],
    '🔍 အခြား Project ရှာပြီး Member Request ပို့မည်': ['🔍 Search Projects & Send Member Request', '🔍 다른 프로젝트 검색 및 가입 요청'],
    '⚠️ Project ဖျက်ရန် အဆိုပြုထားသည် (1/2 Admin)': ['⚠️ Project Deletion Proposed (1/2 Admin)', '⚠️ 프로젝트 삭제 제안됨 (1/2 관리자)'],
    'ထောက်ခံပြီး ဖျက်မည်': ['Confirm & Delete', '확인 후 삭제'],
    'ပယ်ဖျက်မည်': ['Cancel', '취소'],
    'အဆိုပြုချက် ပယ်ဖျက်မည်': ['Cancel Proposal', '삭제 요청 취소'],
    'ငြင်းပယ် / ပယ်ဖျက်မည်': ['Reject / Cancel', '거절 / 취소'],
    'ဒီ Project ကို ဖျက်မည်': ['Delete This Project', '이 프로젝트 삭제'],
    '🔒 အဖွဲ့ဝင်ရှိသော Project များကို Admin ၂ ဦး သဘောတူမှသာ ဖျက်နိုင်ပါမည်။': ['🔒 Team Projects require 2-Admin confirmation before deletion.', '🔒 멤버가 있는 프로젝트는 관리자 2명의 동의가 있어야 삭제됩니다.'],
    '🔒 မိမိတစ်ဦးတည်းရှိသော Project ဖြစ်၍ တိုက်ရိုက်ဖျက်နိုင်ပြီး Deleted History မှ ပြန်ယူသုံးနိုင်ပါသည်။': ['🔒 Solo Project: You can delete directly and restore anytime from Deleted History.', '🔒 1인 프로젝트: 바로 삭제할 수 있으며 삭제 내역에서 언제든 복구 가능합니다.'],
    '🔒 အဖွဲ့ဝင်ရှိသော Project ဖြစ်၍ Admin ၂ ဦး (အဆိုပြုသူ + ထောက်ခံသူ) သဘောတူမှသာ ဖျက်နိုင်ပါမည်။': ['🔒 Team Project: Requires 2 Admins (proposer + confirmer) to delete.', '🔒 팀 프로젝트: 삭제하려면 관리자 2명(요청자 + 승인자)의 동의가 필요합니다.'],
    '🗑️ Deleted History (ဖျက်ထားသော Project ပြန်ယူမည်)': ['🗑️ Deleted History (Restore Projects)', '🗑️ 삭제 내역 (프로젝트 복구)'],
    'Slip Sheet ဆက်တင်များ (Admin)': ['Slip Sheet Settings (Admin)', '명세서 시트 설정 (관리자)'],
    'Sheet ခေါင်းစဉ်': ['Sheet Title', '시트 제목'],
    'မူလ Logo ပြန်သုံးမည်': ['Reset to Default Logo', '기본 로고로 초기화'],
    'ထပ်ထည့်ထားသော Column များ': ['Custom Columns', '추가된 열'],
    'ထပ်ထည့်ထားသော Column မရှိသေးပါ': ['No custom columns added yet', '추가된 열이 없습니다'],
    '+ Column အသစ် ထည့်ရန်': ['+ Add Custom Column', '+ 새 열 추가'],
    'App Theme & အသွင်အပြင်': ['App Theme & Appearance', '앱 테마 및 화면 설정'],
    'ဘဏ်အပြာရင့်': ['Deep Navy', '딥 네이비'],
    'စိမ်းပြာသပ်ရပ်': ['Clean Teal', '에메랄드 틸'],
    'ခရမ်း + ရွှေဝါ': ['Purple + Gold', '퍼플 + 골드'],
    'အနက်/မီးခိုး': ['Minimal Slate', '미니멀 슬레이트'],
    'Home Screen တွင် App အဖြစ် ထည့်သွင်းမည်': ['Install App to Home Screen', '홈 화면에 앱 설치'],
    'iPhone / iPad တွင် App အဖြစ် ထည့်သွင်းနည်း': ['How to Install on iPhone / iPad', 'iPhone / iPad 앱 설치 방법'],
    'Welcome Screen ပြန်ကြည့်မည်': ['Replay Welcome Screen', '환영 화면 다시 보기'],

    // Modals (Entry, Member Action, Member Edit, Leave, Chat Edit, Report, Project Hub, Trash, iOS)
    'စာရင်းအသစ်': ['New Entry', '새 내역'],
    'ပိတ်မည်': ['Close', '닫기'],
    'ဥပမာ - 001': ['e.g. 001', '예: 001'],
    'MMK (မြန်မာကျပ်)': ['MMK (Myanmar Kyat)', 'MMK (미얀마 짯)'],
    'ငွေအမျိုးအစား': ['Currency', '통화'],
    'ရက်စွဲ (စိတ်ကြိုက်ရိုက်ပါ)': ['Date (custom format)', '날짜 (자유 입력)'],
    'ဥပမာ - 15/01': ['e.g. 15/01', '예: 15/01'],
    'Japan / Korea / မှတ်ချက်': ['Japan / Korea / Note', '일본 / 한국 / 메모'],
    'ထည့်ပြီး သိမ်းမည်': ['Add & Save', '추가 및 저장'],
    'ဖျက်မည်': ['Delete', '삭제'],
    'မဖျက်ပါ': ['Cancel', '취소'],
    'မလုပ်ပါ': ['Cancel', '취소'],
    'မထုတ်ပါ': ['Cancel', '취소'],
    'မထွက်ပါ': ['Cancel', '취소'],
    'ထုတ်မည်': ['Remove', '내보내기'],
    'လွှဲပြောင်းပြီး ထွက်မည်': ['Transfer & Leave', '권한 이전 후 나가기'],
    'ဖျက်ရန် အဆိုပြုမည်': ['Propose Delete', '삭제 요청'],
    'အပြီးဖျက်မည်': ['Delete Forever', '영구 삭제'],
    'အပြီးဖျက်': ['Delete Forever', '영구 삭제'],
    'ပြန်ယူသုံးမည် (Restore)': ['Restore Project', '복구하기'],
    'အဖွဲ့ဝင် အချက်အလက်': ['Member Details', '멤버 상세 정보'],
    'မသတ်မှတ်ရသေး': ['Not set', '미지정'],
    'ပုံမှန်ငွေကြေး': ['Default Currency', '기본 통화'],
    'ပုံမှန် ငွေကြေး': ['Default Currency', '기본 통화'],
    'ပုံမှန် မှတ်ချက်': ['Default Note', '기본 메모'],
    'Sheet ID / အမည် သတ်မှတ် / ပြင်မည်': ['Set / Edit Sheet ID & Name', '시트 ID / 이름 설정 및 수정'],
    'Admin အဖြစ် ခန့်အပ်မည်': ['Promote to Admin', '관리자로 임명'],
    'Admin ရာထူး ဖြုတ်မည်': ['Remove Admin Role', '관리자 권한 해제'],
    'Chat စကားပြောမည်': ['Direct Message (Chat)', '1:1 채팅하기'],
    'Project မှ ထုတ်ပယ်မည်': ['Remove from Project', '프로젝트에서 내보내기'],
    'Member ID နှင့် Sheet အမည် သတ်မှတ်ရန်': ['Set Member ID & Sheet Name', '멤버 ID 및 시트 이름 설정'],
    'Sheet အမည်': ['Sheet Name', '시트 이름'],
    'ဥပမာ - Ko Hein': ['e.g. Ko Hein', '예: 홍길동'],
    'လက်ရှိလ Sheet စာရင်းထဲသို့ပါ ထည့် / Update လုပ်မည်': ['Also add / update row in current month Sheet', '이번 달 시트에도 바로 추가/업데이트'],
    'သိမ်းဆည်းမည်': ['Save Changes', '저장하기'],
    'Project မှ ထွက်ခွင့်တောင်းရန် (Leave)': ['Request to Leave Project', '프로젝트 탈퇴 요청'],
    'ထွက်ခွာလိုသည့် အကြောင်းအရင်း': ['Reason for Leaving', '탈퇴 사유'],
    'Project မှ ထွက်ခွာရသည့် အကြောင်းအရင်းကို ရေးပါ…': ['Write your reason for leaving this Project…', '프로젝트를 떠나는 사유를 입력하세요…'],
    'Admin များထံ Leave ခွင့်တောင်းဆိုမှု ပို့ပေးမည်ဖြစ်ပြီး Admin မှ Yes (ထွက်ခွင့်ပြု) နှိပ်မှသာ Project မှ ထွက်ခွာသွားပါမည်။': [
      'Your leave request will be sent to Admins. You will leave once an Admin clicks Yes.',
      '관리자에게 탈퇴 요청이 전송되며 관리자가 승인(예)하면 프로젝트에서 나가게 됩니다.'
    ],
    'Admin ထံ Leave ခွင့်တောင်းမည်': ['Send Leave Request to Admins', '관리자에게 탈퇴 요청 보내기'],
    'မက်ဆေ့ချ် ပြင်ဆင်ရန်': ['Edit Message', '메시지 수정'],
    'Payment Report ပြင်ဆင်ရန်': ['Edit Payment Report', '송금 보고 수정'],
    'စာသား': ['Message Text', '메시지 내용'],
    'ပြင်ဆင်ချက် သိမ်းမည်': ['Save Changes', '수정 저장'],
    'ငွေလွှဲ Report ပို့ရန်': ['Send Payment Report', '송금 보고 보내기'],
    'ID (ရှိလျှင်)': ['ID (optional)', 'ID (선택 사항)'],
    'သင့်အမည်': ['Your Name', '이름'],
    'ရက်စွဲ / မှတ်ချက်': ['Date / Note', '날짜 / 메모'],
    'ဥပမာ - ဇန်နဝါရီလ ငွေလွှဲ / Japan': ['e.g. Jan Transfer / Japan', '예: 1월 송금 / 한국'],
    'ငွေလွှဲပြေစာ Slip ပုံ (မထည့်လည်းရ)': ['Transfer Slip Photo (optional)', '송금 영수증 사진 (선택)'],
    'Chat ထဲသို့ Report ပို့မည်': ['Send Report to Chat', '채팅으로 보고 보내기'],
    'Project များ': ['Projects', '프로젝트'],
    'ကျွန်တော့် Project များ': ['My Projects', '내 프로젝트'],
    'Project ရှာ & ဝင်မည်': ['Search & Join', '검색 및 참여'],
    '+ ဖန်တီး': ['+ Create', '+ 생성'],
    'Project အမည် ရိုက်ရှာပါ…': ['Search Project name…', '프로젝트 이름 검색…'],
    'Request ပို့': ['Join Request', '가입 요청'],
    'ပို့ပြီး (ဖျက်)': ['Sent (Cancel)', '요청됨 (취소)'],
    'ဝင်ရောက်ရန် အခြား Public Project မရှိသေးပါ။': ['No other Public Projects available to join.', '참여할 수 있는 다른 공개 프로젝트가 없습니다.'],
    'Project မရှိသေးပါ။ အောက်တွင် အသစ်ဖန်တီးပါ သို့မဟုတ် “Project ရှာ & ဝင်မည်” မှ ရှာဖွေပါ။': ['No Projects yet. Create one below or search in “Search & Join”.', '아직 프로젝트가 없습니다. 아래에서 새로 만들거나 “검색 및 참여”에서 찾아보세요.'],
    'ဖျက်ထားသော Project များ': ['Deleted Projects', '삭제된 프로젝트'],
    'သင့်အကောင့်မှ ဖျက်ထားသော Project များကိုသာ ပြန်ရှာ၍ ပြန်ယူသုံးနိုင်ပါသည်': ['Search and restore Projects deleted from your account', '내 계정에서 삭제된 프로젝트만 검색하고 복구할 수 있습니다'],
    '🔍 ဖျက်ထားသော Project အမည် ရှာရန်…': ['🔍 Search deleted Project name…', '🔍 삭제된 프로젝트 이름 검색…'],
    'သင့်အကောင့်မှ ဖျက်ထားသော Project မရှိသေးပါ။': ['No deleted Projects in your account.', '삭제된 프로젝트가 없습니다.'],
    'iPhone / iPad တွင် App ထည့်သွင်းနည်း': ['Install App on iPhone / iPad', 'iPhone / iPad 앱 설치 방법'],
    '၁။': ['1.', '1.'],
    '၂။': ['2.', '2.'],
    '၃။': ['3.', '3.'],
    'ဤ Link ကို iPhone ၏': ['Open this link in iPhone’s', '이 링크를 iPhone의'],
    'Browser ဖြင့် ဖွင့်ပါ။': ['browser.', '브라우저로 여세요.'],
    'အောက်ခြေအလယ်ရှိ': ['Tap the', '하단 중앙의'],
    'ခလုတ်ကို နှိပ်ပါ။': ['button at the bottom.', '버튼을 누르세요.'],
    'ကို ရွေးပြီး': ['then tap', '을(를) 선택한 뒤'],
    'နှိပ်ပါ။': ['. ', '을(를) 누르세요.'],
    'Home Screen ပေါ်တွင် MonthlyStatement Icon အသစ်ပေါ်လာပြီး Fullscreen iOS App အစစ်အတိုင်း Gmail/Facebook Login နှင့် Chat အားလုံး သုံးနိုင်ပါမည်။': [
      'The MonthlyStatement icon will appear on your Home Screen and run as a fullscreen iOS app with Gmail/Facebook login and Chat.',
      '홈 화면에 MonthlyStatement 아이콘이 추가되며 전체 화면 iOS 앱처럼 로그인 및 채팅을 모두 이용할 수 있습니다.'
    ],
    'နားလည်ပါပြီ': ['Got It', '확인'],
    'Rules အားလုံး Copy ကူးမည်': ['Copy All Rules', '모든 규칙 복사'],
    'Firebase Console → Build → Firestore Database → Rules တွင် စာဟောင်းအားလုံးဖျက်ပြီး အောက်ပါ Rules ကို Paste ချကာ Publish နှိပ်ပါ။': [
      'In Firebase Console → Build → Firestore Database → Rules, replace all text with the rules below and click Publish.',
      'Firebase 콘솔 → Firestore Database → Rules에서 기존 내용을 지우고 아래 규칙을 붙여넣은 뒤 게시하세요.'
    ],

    // Toasts, Errors, Prompts & Dynamic Helpers
    'သိမ်းနေပါတယ်…': ['Saving…', '저장 중…'],
    'သိမ်းပြီးပါပြီ။': ['Saved.', '저장되었습니다.'],
    'စာရင်း ဖတ်နေပါတယ်…': ['Loading statements…', '장부 불러오는 중…'],
    'Project ဆောက်နေပါတယ်…': ['Creating Project…', '프로젝트 생성 중…'],
    'Project ဖျက်နေပါတယ်…': ['Deleting Project…', '프로젝트 삭제 중…'],
    'Project ပြန်ယူနေပါတယ်…': ['Restoring Project…', '프로젝트 복구 중…'],
    'အပြီးတိုင် ဖျက်နေပါတယ်…': ['Permanently deleting…', '영구 삭제 중…'],
    'File ပြင်ဆင်နေပါတယ်…': ['Preparing file…', '파일 준비 중…'],
    'Member Slip ပြင်ဆင်နေပါတယ်…': ['Preparing Member Slip…', '개인 명세서 준비 중…'],
    'Slip ပုံ ပြင်ဆင်နေပါတယ်…': ['Preparing slip photo…', '영수증 사진 준비 중…'],
    'Member လက်ခံနေပါတယ်…': ['Approving member…', '멤버 승인 중…'],
    'Project မှ ထွက်ခွာနေပါတယ်…': ['Leaving Project…', '프로젝트 나가는 중…'],
    'Owner လွှဲပြောင်းပြီး ထွက်ခွာနေပါတယ်…': ['Transferring ownership & leaving…', '소유권 이전 후 나가는 중…'],
    'အကောင့်ချိတ်ဆက်နေပါတယ်…': ['Signing in…', '로그인 중…'],
    'မျှဝေပြီးပါပြီ။': ['Shared successfully.', '공유되었습니다.'],
    'Copy ကူးပြီးပါပြီ။': ['Copied to clipboard.', '복사되었습니다.'],
    'ပြင်ဆင်ပြီးပါပြီ။': ['Updated.', '수정되었습니다.'],
    'မက်ဆေ့ချ် ဖျက်ပြီးပါပြီ။': ['Message deleted.', '메시지가 삭제되었습니다.'],
    'Comment ဖျက်ပြီးပါပြီ။': ['Comment deleted.', '댓글이 삭제되었습니다.'],
    'Comment ကို ဖျောက်ထားလိုက်ပါပြီ။': ['Comment hidden.', '댓글을 숨겼습니다.'],
    'Comment ကို ပြန်ပြလိုက်ပါပြီ။': ['Comment restored.', '댓글을 다시 표시했습니다.'],
    'Project Profile Logo ပြောင်းပြီးပါပြီ။': ['Project Profile Logo updated.', '프로젝트 프로필 로고가 변경되었습니다.'],
    'App Default Logo ပြန်သုံးထားပါပြီ။': ['Reverted to App Default Logo.', '앱 기본 로고로 복원되었습니다.'],
    'Project ကို Private ပြောင်းပြီးပါပြီ။ ရှာဖွေမှုတွင် မပေါ်တော့ပါ။': ['Project set to Private. Hidden from public search.', '비공개로 전환되었습니다. 검색에 표시되지 않습니다.'],
    'Project ကို Public ပြောင်းပြီးပါပြီ။ အခြားသူများ ရှာဖွေနိုင်ပါပြီ။': ['Project set to Public. Others can now search it.', '공개로 전환되었습니다. 다른 사용자가 검색할 수 있습니다.'],
    'Project အသစ် ဖန်တီးပြီးပါပြီ။ သင်သည် ဤ Project ၏ Admin ဖြစ်ပါသည်။': ['New Project created! You are now its Admin.', '새 프로젝트가 생성되었습니다! 이제 관리자입니다.'],
    'Project ဖျက်ပြီးပါပြီ။': ['Project deleted.', '프로젝트가 삭제되었습니다.'],
    'Project ဖျက်ပြီးပါပြီ။ မှားဖျက်မိပါက “ဖျက်ထားသော Project များ” မှ ပြန်ယူနိုင်ပါသည်။': ['Project deleted. You can restore it anytime from Deleted History.', '프로젝트가 삭제되었습니다. 삭제 내역에서 언제든 복구할 수 있습니다.'],
    'Project ဖျက်ရန် အဆိုပြုပြီးပါပြီ (1/2 Admin)။ အခြား Admin တစ်ဦး ထောက်ခံမှသာ ဖျက်သွားပါမည်။': ['Deletion proposed (1/2 Admin). Waiting for another Admin to confirm.', '삭제가 제안되었습니다 (1/2 관리자). 다른 관리자의 확인이 필요합니다.'],
    'Project ဖျက်ရန် အဆိုပြုချက်ကို ပယ်ဖျက်ပြီးပါပြီ။': ['Project deletion proposal canceled.', '프로젝트 삭제 요청이 취소되었습니다.'],
    'Admin များထံ Leave ခွင့်တောင်းဆိုမှု ပို့ပြီးပါပြီ။': ['Leave request sent to Admins.', '관리자에게 탈퇴 요청을 보냈습니다.'],
    'Leave ခွင့်တောင်းဆိုမှုကို ပြန်ရုပ်သိမ်းပြီးပါပြီ။': ['Leave request canceled.', '탈퇴 요청이 취소되었습니다.'],
    'Member Request ကို ဖျက်လိုက်ပါပြီ။': ['Join request canceled.', '가입 요청을 취소했습니다.'],
    'Member Request လက်ခံပြီးပါပြီ!': ['Member Request Approved!', '멤버 요청이 승인되었습니다!'],
    'Member ID နှင့် Sheet အမည် သိမ်းဆည်းပြီးပါပြီ။': ['Member ID & Sheet Name saved.', '멤버 ID 및 시트 이름이 저장되었습니다.'],
    'Request ကို ငြင်းပယ်ပြီးပါပြီ။': ['Request rejected.', '요청을 거절했습니다.'],
    'ငွေလွှဲ Report ပို့ပြီးပါပြီ။ Admin များထံ Notification ရောက်သွားပါပြီ။': ['Payment Report sent! Admins have been notified.', '송금 보고가 전송되었습니다! 관리자에게 알림이 갔습니다.'],
    'System Notification ဖွင့်ပြီးပါပြီ။': ['System Notifications enabled.', '시스템 알림이 켜졌습니다.'],
    'Browser Setting မှ Notification ပြန်ဖွင့်ပေးပါ': ['Please enable notifications in browser settings.', '브라우저 설정에서 알림을 허용해 주세요.'],
    'Admin များသာ Project Sheet ထုတ်ယူနိုင်ပါသည်။': ['Only Project Admins can export Project Sheets.', '프로젝트 관리자만 시트를 내보낼 수 있습니다.'],
    'Project Owner ဖြစ်သူသာ Public / Private ပြောင်းလဲနိုင်ပါသည်။': ['Only the Project Owner can change Public / Private visibility.', '프로젝트 소유자만 공개/비공개 설정을 변경할 수 있습니다.'],
    'အဆိုပြုသူကိုယ်တိုင် ပြန်လည်ထောက်ခံ၍ မရပါ။ အခြား Admin တစ်ဦး ထောက်ခံရန် လိုအပ်ပါသည်။': ['You cannot confirm your own proposal. Another Admin must confirm.', '본인의 요청은 직접 승인할 수 없습니다. 다른 관리자의 확인이 필요합니다.'],
    'အခြားအဖွဲ့ဝင်များ ရှိနေသော Project ဖြစ်၍ Admin အနည်းဆုံး ၂ ဦး ရှိပြီး အခြား Admin တစ်ဦး ထောက်ခံမှသာ ဖျက်နိုင်ပါမည်။ အဖွဲ့ဝင်များ စာမျက်နှာတွင် Admin ထပ်ခန့်ပါ။': [
      'This Project has other members, so at least 2 Admins are required to confirm deletion. Appoint another Admin in the Members page.',
      '다른 멤버가 있는 프로젝트는 관리자 2명의 확인이 필요합니다. 멤버 페이지에서 관리자를 추가하세요.'
    ],
    'ဒီ Project တွင် သင်တစ်ဦးတည်းသာ ရှိပါသည်။ Project ဖျက်လိုပါက “ဒီ Project ကို ဖျက်မည်” ကို သုံးပါ။': [
      'You are the only member left. Use “Delete This Project” if you want to remove it.',
      '프로젝트에 본인만 남아 있습니다. 삭제하려면 “이 프로젝트 삭제”를 사용하세요.'
    ],
    'Project အမည် ရိုက်ထည့်ပါ။': ['Please enter a Project name.', '프로젝트 이름을 입력하세요.'],
    'အမည်တူနေပါသည်။': ['Name is unchanged.', '기존 이름과 같습니다.'],
    'Project တစ်ခု အရင်ရွေးပါ။': ['Please select a Project first.', '먼저 프로젝트를 선택하세요.'],
    'Project မှ ထွက်ခွာလိုသည့် အကြောင်းအရင်း ရေးထည့်ပါ။': ['Please enter your reason for leaving.', '탈퇴 사유를 입력해 주세요.'],
    'Column အမည်': ['Column Name', '열 이름'],
    'ခေါင်းစဉ်အသစ်': ['New Header Name', '새 열 제목'],
    'Sheet အမည် ဖြည့်ပါ။': ['Please enter a Sheet Name.', '시트 이름을 입력하세요.'],
    'စာသား ဖြည့်ပါ။': ['Please enter text.', '내용을 입력하세요.'],
    'အမည်နဲ့ ပမာဏ (ဂဏန်း) ဖြည့်ပါ။': ['Please enter Name and numeric Amount.', '이름과 금액(숫자)을 입력하세요.'],
    'အမည်နဲ့ ပမာဏ (ဂဏန်း) မှန်အောင် ဖြည့်ပါ။': ['Please enter a valid Name and Amount.', '이름과 금액을 올바르게 입력하세요.'],
    'အမည်နှင့် ပမာဏ မှန်အောင် ဖြည့်ပါ။': ['Please enter a valid Name and Amount.', '이름과 금액을 올바르게 입력하세요.'],
    'Email ပုံစံ မမှန်ပါ။': ['Invalid email address.', '이메일 형식이 올바르지 않습니다.'],
    'Email ပုံစံ မှန်အောင် ရိုက်ထည့်ပါ။': ['Please enter a valid email address.', '올바른 이메일 주소를 입력하세요.'],
    'Email သို့မဟုတ် Password မှားနေပါတယ်။': ['Incorrect email or password.', '이메일 또는 비밀번호가 잘못되었습니다.'],
    'Password အနည်းဆုံး ၆ လုံး ထားပါ။': ['Password must be at least 6 characters.', '비밀번호는 최소 6자 이상이어야 합니다.'],
    'Password ပြန်ယူရန် Email လိပ်စာကို အရင်ရိုက်ထည့်ပါ။': ['Enter your email address first to reset password.', '비밀번호 재설정을 위해 먼저 이메일을 입력하세요.'],
    'အကောင့်ရှိရင် Password ပြောင်းဖို့ Email ရောက်ပါမယ်။': ['If an account exists, a password reset email has been sent.', '계정이 존재하면 비밀번호 재설정 이메일이 발송됩니다.'],
    'ဒီ Email နဲ့ အကောင့်ရှိပြီးသားပါ။ Login ဝင်ပါ။': ['An account with this email already exists. Please sign in.', '이미 가입된 이메일입니다. 로그인해 주세요.'],
    'ဒီ Email ကို အခြားနည်းနဲ့ ဖွင့်ထားပါတယ်။ အဲ့ဒီနည်းနဲ့ ဝင်ပါ။': ['This email uses another sign-in method. Please sign in with that method.', '이 이메일은 다른 로그인 방식으로 가입되어 있습니다.'],
    'Popup ပိတ်ထားပါတယ်။ Chrome / Safari ဖြင့် ဖွင့်ပါ သို့မဟုတ် Email ဖြင့် ဝင်ပါ။': ['Popup was blocked. Open in Chrome/Safari or sign in with Email.', '팝업이 차단되었습니다. Chrome/Safari에서 열거나 이메일로 로그인하세요.'],
    'အင်တာနက် ချိတ်ဆက်မှုကို စစ်ဆေးပြီး ပြန်ဖွင့်ပါ။': ['Please check your internet connection and reload.', '인터넷 연결을 확인한 뒤 다시 열어 주세요.'],
    'ဒီမက်ဆေ့ချ်ကို ဖျက်မလား။': ['Delete this message?', '이 메시지를 삭제하시겠습니까?'],
    'ဒီအတန်းက မှတ်ချက်ထဲက နိုင်ငံအလိုက် ငွေအမျိုးအစား သတ်မှတ်ထားပါတယ်။': ['Currency is auto-matched from the country in Note.', '메모의 국가에 따라 통화가 자동 설정됩니다.'],
    'Leave ခွင့်တောင်းဆိုမှု ငြင်းပယ်ခံရသည်': ['Leave Request Rejected', '탈퇴 요청이 거절되었습니다'],
    'Leave ခွင့်တောင်းထားသည်': ['Leave Requested', '탈퇴 요청 중'],
    'Member အဖြစ် ဝင်ခွင့်တောင်းထားသည်': ['Requested to join as Member', '멤버 가입을 요청했습니다'],
    'Project မှ ထွက်ခွင့်တောင်းထားပါသည်': ['Requested to leave the Project', '프로젝트 탈퇴를 요청했습니다'],
    '⚠️ Project ဖျက်ရန် အဆိုပြုချက်': ['⚠️ Project Deletion Proposal', '⚠️ 프로젝트 삭제 제안'],
    '⚠️ Project ဖျက်ရန် အဆိုပြုထားသည် (အခြား Admin ထောက်ခံမှု စောင့်နေဆဲ)': ['⚠️ Deletion Proposed (Waiting for 2nd Admin)', '⚠️ 삭제 제안됨 (다른 관리자 확인 대기 중)'],
    'အခြား Admin တစ်ဦး ထောက်ခံမှသာ ဖျက်ပစ်ပါမည်။ Settings တွင် ပယ်ဖျက်နိုင်ပါသည်။': ['Another Admin must confirm. You can cancel in Settings.', '다른 관리자가 확인해야 삭제됩니다. 설정에서 취소할 수 있습니다.'],
    'Settings တွင် စစ်ဆေးပြီး ထောက်ခံ (Confirm) သို့မဟုတ် ပယ်ဖျက်နိုင်ပါသည်။': ['Review in Settings to Confirm or Cancel.', '설정에서 확인 후 승인 또는 취소할 수 있습니다.'],
    'Chat Report မှ Sheet ထဲဖြည့်နေသည်': ['Filling Sheet from Chat Report', '채팅 보고서에서 시트 입력 중'],
    'ဖြုတ်': ['Remove', '제거'],
    'မသိမ်းနိုင်ပါ။': ['Could not save.', '저장할 수 없습니다.'],
    'မသိမ်းနိုင်ပါ။ အင်တာနက် သို့မဟုတ် Admin ခွင့်ပြုချက်ကို စစ်ပါ။': ['Save failed. Check your internet or Admin permission.', '저장 실패. 인터넷 연결 또는 관리자 권한을 확인하세요.'],
    'မဖျက်နိုင်ပါ။': ['Could not delete.', '삭제할 수 없습니다.'],
    'မဖယ်ရှားနိုင်ပါ။': ['Could not remove.', '제거할 수 없습니다.'],
    'မငြင်းပယ်နိုင်ပါ။': ['Could not reject.', '거절할 수 없습니다.'],
    'မပယ်ဖျက်နိုင်ပါ။': ['Could not cancel.', '취소할 수 없습니다.'],
    'ပြန်မရုပ်သိမ်းနိုင်ပါ။': ['Could not cancel request.', '요청을 취소할 수 없습니다.'],
    'မပြင်နိုင်ပါ။ Firestore Rules ကို စစ်ပါ။': ['Could not update. Please check Firestore Rules.', '수정할 수 없습니다. Firestore 규칙을 확인하세요.'],
    'Admin မထည့်နိုင်ပါ။': ['Could not add Admin.', '관리자를 추가할 수 없습니다.'],
    'Admin မဖြုတ်နိုင်ပါ။': ['Could not remove Admin.', '관리자를 해제할 수 없습니다.'],
    'Comment မပို့နိုင်ပါ။': ['Could not post comment.', '댓글을 등록할 수 없습니다.'],
    'Comment မပြောင်းနိုင်ပါ။': ['Could not update comment.', '댓글을 수정할 수 없습니다.'],
    'Comment မဖျက်နိုင်ပါ။': ['Could not delete comment.', '댓글을 삭제할 수 없습니다.'],
    'မက်ဆေ့ချ် မပို့နိုင်ပါ။': ['Could not send message.', '메시지를 보낼 수 없습니다.'],
    'Chat ချိတ်ဆက်မှု မရသေးပါ။': ['Chat is not connected yet.', '채팅이 아직 연결되지 않았습니다.'],
    'ပုံဖတ်မရပါ။': ['Could not read image.', '이미지를 불러올 수 없습니다.'],
    'File မသိမ်းရသေးပါ။ ထပ်ကြိုးစားပါ။': ['Could not save file. Please try again.', '파일을 저장하지 못했습니다. 다시 시도해 주세요.'],
    'Slip Sheet မသိမ်းနိုင်သေးပါ။ ထပ်ကြိုးစားပါ။': ['Could not save Slip Sheet. Please try again.', '명세서를 저장하지 못했습니다. 다시 시도해 주세요.'],
    'Project Logo မပြောင်းနိုင်ပါ။': ['Could not change Project Logo.', '프로젝트 로고를 변경할 수 없습니다.'],
    'Logo ပြန်မပြောင်းနိုင်ပါ။': ['Could not reset logo.', '로고를 초기화할 수 없습니다.'],
    'Project အမည် မပြောင်းနိုင်ပါ။': ['Could not rename Project.', '프로젝트 이름을 변경할 수 없습니다.'],
    'Privacy မပြောင်းနိုင်ပါ။': ['Could not change privacy setting.', '공개 설정을 변경할 수 없습니다.'],
    'Request မပို့နိုင်ပါ။': ['Could not send request.', '요청을 보낼 수 없습니다.'],
    'လက်ခံမရပါ။ ထပ်ကြိုးစားပါ။': ['Could not approve. Please try again.', '승인하지 못했습니다. 다시 시도해 주세요.'],
    'Leave ခွင့်တောင်းဆိုမှု မပို့နိုင်ပါ။': ['Could not send leave request.', '탈퇴 요청을 보낼 수 없습니다.'],
    'Leave တောင်းဆိုမှု မငြင်းပယ်နိုင်ပါ။': ['Could not reject leave request.', '탈퇴 요청을 거절할 수 없습니다.'],
    'Project မှ မထွက်နိုင်ပါ။': ['Could not leave Project.', '프로젝트에서 나갈 수 없습니다.'],
    'Project ပြန်မယူနိုင်ပါ။': ['Could not restore Project.', '프로젝트를 복구할 수 없습니다.'],
    'အဆိုပြုချက် မပို့နိုင်ပါ။': ['Could not submit proposal.', '요청을 전송할 수 없습니다.'],
    'ယခင်စာရင်း': ['Previous Ledger', '이전 장부']
  };

  // Dynamic Pattern Translators: [Regex, EN replacement, KO replacement]
  const PATTERNS = [
    [/^(\d+)\/(\d+) ဦး$/, '$1/$2 paid', '$1/$2명'],
    [/^(\d+) ဦး \/ ကြိမ်$/, '$1 entries', '$1건'],
    [/^(\d+) ဦး$/, '$1 entries', '$1명'],
    [/^(\d+) ကြိမ်$/, '$1 entries', '$1건'],
    [/^(\d{4}) တစ်နှစ်တာ အနှစ်ချုပ်$/, '$1 Yearly Summary', '$1년 연간 요약'],
    [/^(\d{4}) နှစ်ချုပ်$/, '$1 Yearly', '$1년 연간'],
    [/^(.+) — (\d{4}) တစ်နှစ်စာ အချုပ်$/, '$1 — $2 Yearly Summary', '$1 — $2년 연간 요약'],
    [/^(.*) (\d{4}) ခုနှစ်$/, '$1 $2', '$1 $2년'],
    [/^(\d{4}) ခုနှစ်$/, '$1', '$1년'],
    [/^Admin: (.+) · (\d+) ဦး$/, 'Admin: $1 · $2 members', '관리자: $1 · $2명'],
    [/^အကြောင်းအရင်း: (.+)$/, 'Reason: $1', '사유: $1'],
    [/^Leave အကြောင်းအရင်း: (.+)$/, 'Leave Reason: $1', '탈퇴 사유: $1'],
    [/^ဖျက်ခဲ့သူ: (.+) · (.+)$/, 'Deleted by: $1 · $2', '삭제자: $1 · $2'],
    [/^⏳ Leave ခွင့်တောင်းဆိုထားပြီး Admin များ စစ်ဆေးနေဆဲဖြစ်ပါသည်။ အကြောင်းအရင်း: “(.*)”$/, '⏳ Leave request pending Admin review. Reason: “$1”', '⏳ 탈퇴 요청이 관리자 검토 중입니다. 사유: “$1”'],
    [/^⏳ Leave ခွင့်တောင်းထားသည် — (.*)$/, '⏳ Leave requested — $1', '⏳ 탈퇴 요청됨 — $1'],
    [/^❌ သင်၏ Leave ခွင့်တောင်းဆိုမှုကို Admin \((.+)\) မှ ငြင်းပယ်ထားပါသည်။ ထပ်မံတောင်းဆိုလိုပါက အောက်ပါခလုတ်ကို နှိပ်ပါ။$/, '❌ Your leave request was rejected by Admin ($1). Tap below to request again.', '❌ 관리자($1)가 탈퇴 요청을 거절했습니다. 다시 요청하려면 아래 버튼을 누르세요.'],
    [/^Admin \((.+)\) မှ သင်၏ Leave တောင်းဆိုမှုကို ငြင်းပယ်လိုက်ပါသည်။$/, 'Admin ($1) rejected your leave request.', '관리자($1)가 탈퇴 요청을 거절했습니다.'],
    [/^Join Request \((\d+)\) နှင့် Leave Request \((\d+)\) စောင့်ဆိုင်းနေပါသည်$/, '$1 Join & $2 Leave request(s) pending', '가입 요청 $1건 · 탈퇴 요청 $2건 대기 중'],
    [/^Project မှ Leave ခွင့်တောင်းဆိုမှု \((\d+) ဦး\) စောင့်ဆိုင်းနေပါသည်$/, '$1 Leave request(s) pending', '프로젝트 탈퇴 요청 $1건 대기 중'],
    [/^အဖွဲ့ဝင် Request အသစ် \((\d+) ဦး\) စောင့်ဆိုင်းနေပါသည်$/, '$1 new Member request(s) pending', '새 멤버 요청 $1건 대기 중'],
    [/^အဖွဲ့ဝင် Request အသစ်: (.+)$/, 'New Member Request: $1', '새 멤버 요청: $1'],
    [/^Leave ခွင့်တောင်းဆိုမှု: (.+)$/, 'Leave Request: $1', '탈퇴 요청: $1'],
    [/^(.+) · Comment အသစ်$/, '$1 · New Comment', '$1 · 새 댓글'],
    [/^⚠️ (.+) မှ Project ဖျက်ရန် အဆိုပြုထားသည်$/, '⚠️ $1 proposed deleting this Project', '⚠️ $1님이 프로젝트 삭제를 제안했습니다'],
    [/^သင် \((.+)\) မှ “(.+)” ကို ဖျက်ရန် အဆိုပြုထားပါသည်။ အခြား Admin တစ်ဦး ထပ်မံထောက်ခံ \(Confirm\) မှသာ Project အပြီးတိုင် ပျက်သွားပါမည်။$/, 'You ($1) proposed deleting “$2”. Another Admin must confirm before it is deleted.', '본인($1)이 “$2” 삭제를 제안했습니다. 다른 관리자가 확인해야 삭제됩니다.'],
    [/^(.+) မှ “(.+)” ကို ဖျက်ရန် အဆိုပြုထားပါသည်။ သင်ထပ်မံထောက်ခံပါက Project နှင့် စာရင်းအားလုံး အပြီးတိုင် ပျက်သွားပါမည်။$/, '$1 proposed deleting “$2”. Confirming will delete this Project and move it to Deleted History.', '$1님이 “$2” 삭제를 제안했습니다. 확인 시 프로젝트가 삭제 내역으로 이동합니다.'],
    [/^(.+) မှ “(.+)” ကို ဖျက်ရန် အဆိုပြုထားပါသည်။$/, '$1 proposed deleting “$2”.', '$1님이 “$2” 삭제를 제안했습니다.'],
    [/^(.+) ၏ အဆိုပြုချက်ကို ထောက်ခံပြီး “(.+)” ကို ဖျက်မှာ သေချာပါသလား။ \(မှားဖျက်မိပါက “ဖျက်ထားသော Project များ” မှ ပြန်ယူနိုင်ပါသည်။\)$/, 'Confirm $1’s proposal to delete “$2”? (Recoverable from Deleted History if needed.)', '$1님의 요청을 승인해 “$2”을(를) 삭제하시겠습니까? (삭제 내역에서 복구 가능합니다.)'],
    [/^“(.+)” ကို ဖျက်မှာ သေချာပါသလား။ \(လိုအပ်ပါက Deleted History မှ ပြန်ရှာ၍ ပြန်ယူသုံးနိုင်ပါသည်။\)$/, 'Delete “$1”? (You can restore it anytime from Deleted History.)', '“$1”을(를) 삭제하시겠습니까? (필요 시 삭제 내역에서 복구할 수 있습니다.)'],
    [/^“(.+)” ကို ဖျက်ရန် အဆိုပြုမည်လား။ အခြား Admin တစ်ဦး ထပ်မံထောက်ခံ \(Confirm\) မှသာ Project ဖျက်သွားပါမည်။$/, 'Propose deleting “$1”? Another Admin must confirm before deletion.', '“$1” 삭제를 제안하시겠습니까? 다른 관리자가 확인해야 삭제됩니다.'],
    [/^“(.+)” ကို အပြီးတိုင် ဖျက်ပစ်မှာ သေချာပါသလား။ နောက်တစ်ကြိမ် ပြန်ယူ၍ မရတော့ပါ။$/, 'Permanently delete “$1”? This cannot be undone.', '“$1”을(를) 영구 삭제하시겠습니까? 복구할 수 없습니다.'],
    [/^“(.+)” နှင့် စာရင်းအားလုံးကို ဖျက်မှာ သေချာပါသလား။$/, 'Delete “$1” and all its statements?', '“$1” 및 모든 장부를 삭제하시겠습니까?'],
    [/^“(.+)” ကို ဒီ Project မှ ထုတ်ပစ်မှာ သေချာပါသလား။$/, 'Remove “$1” from this Project?', '“$1”님을 이 프로젝트에서 내보내시겠습니까?'],
    [/^“(.+)” မှ Admin အဖြစ်မှ ထွက်ခွာမှာ သေချာပါသလား။$/, 'Leave “$1” as Admin?', '“$1” 관리자에서 나가시겠습니까?'],
    [/^သင်သည် Owner ဖြစ်ပါသည်။ ထွက်ခွာပါက “(.+)” ထံ Owner တာဝန် လွှဲပြောင်းပေးပါမည်။ “(.+)” မှ ထွက်ခွာမှာ သေချာပါသလား။$/, 'You are the Owner. Ownership will transfer to “$1”. Leave “$2”?', '현재 소유자입니다. 나가면 “$1”님에게 소유권이 이전됩니다. “$2”에서 나가시겠습니까?'],
    [/^“(.+)” Project ကို ပြန်ယူသုံးစွဲနိုင်ပါပြီ။$/, 'Project “$1” restored!', '“$1” 프로젝트가 복구되었습니다!'],
    [/^“(.+)” ကို အပြီးတိုင် ဖျက်ပြီးပါပြီ။$/, '“$1” permanently deleted.', '“$1”이(가) 영구 삭제되었습니다.'],
    [/^“(.+)” Project မှ ထွက်ခွာပြီးပါပြီ။$/, 'Left Project “$1”.', '“$1” 프로젝트에서 나갔습니다.'],
    [/^“(.+)” မှ ထွက်ခွာပြီးပါပြီ။$/, 'Left “$1”.', '“$1”에서 나갔습니다.'],
    [/^Owner တာဝန် လွှဲပြောင်းပြီး “(.+)” မှ ထွက်ခွာပြီးပါပြီ။$/, 'Ownership transferred and left “$1”.', '소유권을 이전하고 “$1”에서 나갔습니다.'],
    [/^“(.+)” Project ထဲ ဝင်ရောက်ကြည့်ရှုနိုင်ပါပြီ။$/, 'You can now open and view “$1”.', '이제 “$1” 프로젝트에 입장할 수 있습니다.'],
    [/^“(.+)” Admin ထံ Member Request ပို့ပြီးပါပြီ။$/, 'Member Request sent to “$1” Admin.', '“$1” 관리자에게 가입 요청을 보냈습니다.'],
    [/^“(.+)” သို့ Member ဝင်ရန် မိတ်ဆက်စာ သို့မဟုတ် ID \(မထည့်လည်းရ\)$/, 'Intro note or ID to join “$1” (optional)', '“$1” 가입 인사 또는 ID (선택 사항)'],
    [/^Project အမည်ကို “(.+)” သို့ ပြောင်းပြီးပါပြီ။$/, 'Project renamed to “$1”.', '프로젝트 이름이 “$1”(으)로 변경되었습니다.'],
    [/^(.+) ကို ဒီ Project ၏ Admin အဖြစ် ခန့်အပ်ပြီးပါပြီ။$/, '$1 promoted to Project Admin.', '$1님을 프로젝트 관리자로 임명했습니다.'],
    [/^(.+) ကို Admin မှ ဖြုတ်ပြီးပါပြီ။$/, 'Removed Admin role from $1.', '$1님의 관리자 권한을 해제했습니다.'],
    [/^(.+) ကို Project မှ ထုတ်ပယ်ပြီးပါပြီ။$/, 'Removed $1 from the Project.', '$1님을 프로젝트에서 내보냈습니다.'],
    [/^(.+) အား Project မှ ထွက်ခွင့်ပြုပြီးပါပြီ \(Yes\)။$/, 'Approved leave request for $1 (Yes).', '$1님의 탈퇴 요청을 승인했습니다 (예).'],
    [/^(.+) ၏ Leave တောင်းဆိုမှုကို ငြင်းပယ်လိုက်ပါပြီ \(No\)။$/, 'Rejected leave request for $1 (No).', '$1님의 탈퇴 요청을 거절했습니다 (아니오).'],
    [/^(.+) ကို အဖွဲ့ဝင်အဖြစ် လက်ခံပြီးပါပြီ။ Sheet ID သတ်မှတ်နိုင်ပါပြီ။$/, 'Approved $1 as Member! You can now assign a Sheet ID.', '$1님을 멤버로 승인했습니다! 이제 시트 ID를 지정할 수 있습니다.'],
    [/^(.+) အတွက် မှတ်ချက် မရှိသေးပါ။$/, 'No comments for $1 yet.', '$1 댓글이 아직 없습니다.'],
    [/^(.+) အတွက် စာရင်း မရှိသေးပါ။$/, 'No entries for $1 yet.', '$1 내역이 아직 없습니다.'],
    [/^“(.+)” နှင့် ကိုက်ညီသော Public Project မတွေ့ပါ။$/, 'No Public Projects matching “$1”.', '“$1”와 일치하는 공개 프로젝트가 없습니다.'],
    [/^“(.+)” နှင့် ကိုက်ညီသော ဖျက်ထားသည့် Project မတွေ့ပါ။$/, 'No deleted Projects matching “$1”.', '“$1”와 일치하는 삭제된 프로젝트가 없습니다.'],
    [/^“(.+)” နှင့် ကိုက်ညီသော အဖွဲ့ဝင် မတွေ့ပါ။$/, 'No members matching “$1”.', '“$1”와 일치하는 멤버가 없습니다.'],
    [/^\((.+) တွင် ဖြည့်ပြီး\)$/, '(Recorded in $1)', '($1에 반영됨)'],
    [/^စဉ် (\d+) ကို ပြင်နေပါတယ်$/, 'Editing Row #$1', '$1번 행 수정 중'],
    [/^စဉ် (\d+) ကို Chat Report မှ Update လုပ်နေသည်$/, 'Updating Row #$1 from Chat Report', '채팅 보고서에서 $1번 행 업데이트 중'],
    [/^စဉ် (\d+) “(.+)” ကို ဖျက်မလား။$/, 'Delete Row #$1 “$2”?', '$1번 행 “$2”을(를) 삭제하시겠습니까?'],
    [/^“(.+)” column ကို ဖျက်မလား။$/, 'Delete column “$1”?', '“$1” 열을 삭제하시겠습니까?'],
    [/^(.+) စုစုပေါင်း row ကို ဖျက်မလား။$/, 'Hide $1 total row?', '$1 합계 행을 숨기시겠습니까?'],
    [/^(.+) Slip Sheet သိမ်းပြီးပါပြီ။$/, '$1 Slip Sheet saved.', '$1 명세서가 저장되었습니다.'],
    [/^(.+) file သိမ်းပြီးပါပြီ။$/, '$1 file saved.', '$1 파일이 저장되었습니다.'],
    [/^(.+) \(Owner ဖြစ်သူသာ Public \/ Private ပြောင်းလဲနိုင်ပါသည်။\)$/, '$1 (Only the Owner can change Public / Private.)', '$1 (소유자만 공개/비공개 설정을 변경할 수 있습니다.)'],
    [/^Project ကို ဖတ်မရပါ \((.+)\)။$/, 'Could not load Project ($1).', '프로젝트를 불러올 수 없습니다 ($1).'],
    [/^Project မဆောက်နိုင်ပါ \((.+)\)။$/, 'Could not create Project ($1).', '프로젝트를 생성할 수 없습니다 ($1).'],
    [/^Project များ ဖတ်မရပါ \((.+)\)။$/, 'Could not load Projects ($1).', '프로젝트 목록을 불러올 수 없습니다 ($1).'],
    [/^မဖျက်နိုင်ပါ \((.+)\)။$/, 'Could not delete ($1).', '삭제할 수 없습니다 ($1).'],
    [/^အပြီးတိုင် မဖျက်နိုင်ပါ \((.+)\)။$/, 'Could not permanently delete ($1).', '영구 삭제할 수 없습니다 ($1).'],
    [/^ဝင်လို့မရပါ \((.+)\)$/, 'Sign-in failed ($1)', '로그인 실패 ($1)'],
    [/^စာရင်းကို ဖတ်မရပါ \((.+)\)။ Firestore setup ကို စစ်ပါ။$/, 'Could not load ledger ($1). Please check Firestore setup.', '장부를 불러올 수 없습니다 ($1). Firestore 설정을 확인하세요.'],
    [/^(.+) \[Admin\]$/, '$1 [Admin]', '$1 [관리자]'],
    [/^(.+) \[Member\]$/, '$1 [Member]', '$1 [멤버]'],
    [/^(.+) \(သင်\)$/, '$1 (You)', '$1 (나)'],
    [/^“(.+)” ကို ဖျက်ရန် အဆိုပြုလိုက်ပါပြီ။ နောက်ထပ် Admin ၁ ဦး ထောက်ခံပေးရန် လိုအပ်ပါသည်။$/, 'Proposed deleting “$1”. Waiting for 1 more Admin to confirm.', '“$1” 삭제를 제안했습니다. 다른 관리자 1명의 확인이 필요합니다.'],
    [/^✅ “(.+)” ကို ဖျက်လိုက်ပါပြီ။ Deleted History တွင် ပြန်ရှာ၍ ပြန်ယူနိုင်ပါသည်။$/, '✅ Deleted “$1”. You can restore it anytime from Deleted History.', '✅ “$1”이(가) 삭제되었습니다. 삭제 내역에서 복구할 수 있습니다.'],
    [/^ID “(.+)” သည် စဉ် (\d+) \((.+)\) တွင် ရှိပြီးသားဖြစ်ပါသည်။ Sheet တစ်ခုတည်းတွင် ID တူ နှစ်ခု ထည့်၍ မရပါ။$/, 'ID “$1” already exists at Row #$2 ($3). Duplicate IDs are not allowed on the same Sheet.', 'ID “$1”은(는) $2번 행($3)에 이미 있습니다. 같은 시트에 중복 ID를 추가할 수 없습니다.'],
    [/^အမည် “(.+)” သည် စဉ် (\d+)(.*) တွင် ရှိပြီးသားဖြစ်ပါသည်။ မတူညီသော အမည် ပြောင်းရေးပါ။$/, 'Name “$1” already exists at Row #$2$3. Please enter a different name.', '이름 “$1”은(는) $2번 행$3에 이미 있습니다. 다른 이름으로 변경해 주세요.'],
    [/^ID “(.+)” ကို အခြား Member \((.+)\) တွင် သုံးထားပြီးသားဖြစ်ပါသည်။$/, 'ID “$1” is already assigned to another member ($2).', 'ID “$1”은(는) 다른 멤버($2)에게 이미 배정되었습니다.'],
    [/^Sheet အမည် “(.+)” ကို အခြား Member \((.+)\) တွင် သုံးထားပြီးသားဖြစ်ပါသည်။ မတူညီသော အမည် ပြောင်းရေးပါ။$/, 'Sheet Name “$1” is already used by another member ($2). Please use a different name.', '시트 이름 “$1”은(는) 다른 멤버($2)가 사용 중입니다. 다른 이름을 입력해 주세요.'],
    [/^⚠️ ရှာဖွေမှုနှင့် ကိုက်ညီသော စာရင်း မတွေ့ပါ။$/, 'No matching rows found.', '일치하는 항목이 없습니다.'],
    [/^စာရင်း (\d+) ခု$/, '$1 entries', '$1건'],
    [/^စာရင်း (\d+) ခု · သွင်းပြီး (\d+) ဦး$/, '$1 rows · $2 paid', '총 $1건 · 입금 완료 $2명'],
    [/^✅ နောက်ဆုံးဗားရှင်း \((.+)\) ဖြစ်နေပါပြီ။$/, '✅ You are on the latest version ($1).', '✅ 최신 버전($1)을 사용 중입니다.'],
    [/^(.+) \((A→Z|Z→A)\) စီပြီးပါပြီ။$/, 'Sorted by $1 ($2).', '$1 기준($2) 정렬 완료.'],
    [/^📋 ([A-Z]+\d+) Copy ကူးပြီးပါပြီ။$/, '📋 Copied cell $1.', '📋 $1 셀을 복사했습니다.'],
    [/^📌 ([A-Z]+\d+) သို့ Paste ကပ်ပြီးပါပြီ။$/, '📌 Pasted into $1.', '📌 $1 셀에 붙여넣었습니다.'],
    [/^⬇️ ([A-Z]+\d+) သို့ Fill Down လုပ်ပြီးပါပြီ။$/, '⬇️ Filled down into $1.', '⬇️ $1 셀로 아래 채우기 완료.']
  ];

  // Extra exact entries for edge-case toasts & hints
  Object.assign(DICT, {
    'သေချာရင် ထပ်နှိပ်ပါ': ['Tap again to confirm', '다시 눌러 확인'],
    'Admin အသစ်': ['New Admin', '새 관리자'],
    'အမည်:': ['Name:', '이름:'],
    'Slip Sheet သိမ်းပြီးပါပြီ။': ['Slip Sheet saved.', '명세서가 저장되었습니다.'],
    'file သိမ်းပြီးပါပြီ။': ['File saved.', '파일이 저장되었습니다.'],
    'Chat သုံးရန် Project တစ်ခုရွေးပြီး v4 Firestore Rules ကို Publish လုပ်ပေးပါ။': ['Select a Project and publish v4 Firestore Rules to use Chat.', '채팅을 사용하려면 프로젝트를 선택하고 v4 Firestore 규칙을 게시하세요.'],
    'Project ရှာဖွေရန် v4 Firestore Rules ကို အရင် Publish လုပ်ပေးပါ။': ['Please publish v4 Firestore Rules first to search Projects.', '프로젝트를 검색하려면 먼저 v4 Firestore 규칙을 게시하세요.'],
    'v4 Firestore Rules Copy ကူးပြီးပါပြီ။': ['v4 Firestore Rules copied.', 'v4 Firestore 규칙이 복사되었습니다.'],
    'v4 Firestore Rules Copy ကူးပြီးပါပြီ။ Firebase Console တွင် Publish လုပ်ပါ။': ['v4 Firestore Rules copied. Publish them in Firebase Console.', 'v4 Firestore 규칙이 복사되었습니다. Firebase 콘솔에서 게시하세요.'],
    'Project ဖျက်ရန် သဘောတူညီမှု လိုအပ်နေပါသည်': ['Project deletion approval required', '프로젝트 삭제 승인 필요'],
    'တစ်ယောက်တည်းရှိသော Project ဖြစ်၍ တိုက်ရိုက် ဖျက်နိုင်ပြီး Deleted History တွင် ပြန်ယူနိုင်ပါသည်။': ['Solo Project: you can delete it directly and restore it later from Deleted History.', '1인 프로젝트는 바로 삭제할 수 있으며 삭제 내역에서 복구할 수 있습니다.'],
    'Logo မူလအရောင်': ['Signature Logo Theme', '시그니처 로고 테마'],
    '🔍 ID၊ အမည် သို့မဟုတ် မှတ်ချက် ရှာရန်…': ['🔍 Search ID, Name, or Note…', '🔍 ID, 이름 또는 메모 검색…'],
    'အားလုံး': ['All', '전체'],
    'သွင်းပြီး': ['Paid', '입금 완료'],
    'မသွင်းသေး': ['Unpaid', '미입금'],
    '⚠️ တူနေ (': ['⚠️ Duplicates (', '⚠️ 중복 ('],
    'ရှာဖွေမှုနှင့် ကိုက်ညီသော စာရင်း မတွေ့ပါ။': ['No matching rows found.', '일치하는 항목이 없습니다.'],
    'Sheet ကို ဖွင့်ပြီး ဇယားအပြည့်ဖြင့် ကြည့်ရှု၊ တိုက်ရိုက်ပြင်ဆင်၊ (+) ဖြင့် Row/Column တိုးခြင်းနှင့် ဖိထား၍ ဖျက်ခြင်းများ လုပ်ဆောင်နိုင်ပါသည်။': ['Open the full-screen Excel Sheet to view, edit cells, use formulas (=SUM), Sort, Freeze, Copy/Paste, or long-press to delete.', '전체 화면 Excel 시트를 열어 셀 편집, 수식(=SUM), 정렬, 틀 고정, 복사/붙여넣기 및 길게 눌러 삭제 기능을 사용할 수 있습니다.'],
    'လစဉ် Slip Sheet ဇယားကို မျက်နှာပြင်အပြည့်ဖြင့် ကြည်လင်စွာ ဖွင့်ကြည့်နိုင်ပါသည်။': ['Open the full-screen Excel Monthly Slip Sheet for a clear, comfortable view.', '전체 화면 Excel 월간 명세서 시트를 선명하고 편리하게 확인할 수 있습니다.'],
    '📝 Sheet ဖွင့်ပြီး ကြည့် / ပြင်မည်': ['📝 Open & Edit Sheet', '📝 시트 열기 / 편집'],
    '📄 လစဉ် Sheet ဖွင့်ကြည့်မည်': ['📄 Open Monthly Sheet', '📄 월간 시트 보기'],
    'အကွက်ကိုနှိပ်ပြင် · ဘေး/အောက် (+) ဖြင့် Column/Row တိုး · ဖိထား၍ ဖျက် (Yes/No)': ['Tap cell to edit · Use (+) to add Column/Row · Long-press to delete (Yes/No)', '셀 탭하여 수정 · (+)로 열/행 추가 · 길게 눌러 삭제 (예/아니오)'],
    'Column အသစ် ထည့်ရန်': ['Add New Column', '새 열 추가'],
    '+ အတန်းအသစ် ထည့်ရန် (Add Row)': ['+ Add New Row', '+ 새 행 추가'],
    'Yes (ဖျက်မည်)': ['Yes (Delete)', '예 (삭제)'],
    'No (မဖျက်ပါ)': ['No (Cancel)', '아니오 (취소)'],
    '✨ App ဗားရှင်းအသစ် ရရှိနိုင်ပါပြီ': ['✨ New App Update Available', '✨ 새 앱 업데이트 가능'],
    'တစ်ချက်နှိပ်ပြီး ချက်ချင်း Update လုပ်နိုင်ပါသည်': ['Tap once to update automatically', '한 번의 탭으로 바로 업데이트하세요'],
    'Update လုပ်မည်': ['Update', '업데이트'],
    'App ဗားရှင်း & Update': ['App Version & Updates', '앱 버전 및 업데이트'],
    '🔄 Update စစ်ဆေးမည်': ['🔄 Check for Updates', '🔄 업데이트 확인'],
    '✨ App ဗားရှင်းအသစ် ထွက်ရှိပါပြီ': ['✨ New App Update Ready', '✨ 새 버전이 출시되었습니다'],
    'Update နှိပ်လိုက်ရုံဖြင့် စာရင်းအချက်အလက်များ မပျောက်ဘဲ အလိုအလျောက် Update / Install လုပ်ပေးပါမည်။': ['Tap Update to install the latest version automatically without losing any data.', '업데이트를 누르면 데이터 손실 없이 최신 버전이 자동으로 설치됩니다.'],
    '🚀 ယခု Update & Install လုပ်မည်': ['🚀 Update & Install Now', '🚀 지금 업데이트 및 설치'],
    'နောက်မှ လုပ်မည်': ['Later', '나중에'],
    'Update စစ်ဆေးနေပါသည်…': ['Checking for updates…', '업데이트 확인 중…'],
    'Update လုပ်နေပါသည်…': ['Updating app…', '앱 업데이트 중…'],
    'Update စစ်ဆေး၍ မရသေးပါ။ အင်တာနက် စစ်ပေးပါ။': ['Could not check for updates. Please check your internet.', '업데이트를 확인할 수 없습니다. 인터넷 연결을 확인하세요.'],
    'ပြန်လုပ်မည်': ['Redo', '다시 실행'],
    'Excel (.xls) ထုတ်မည်': ['Export Excel (.xls)', 'Excel (.xls) 내보내기'],
    'ရှာဖွေ / စစ်ထုတ်': ['Search / Filter', '검색 / 필터'],
    'ရှာ': ['Find', '찾기'],
    'ခေါင်းစဉ်နှင့် ID ကို ပုံသေထားမည်': ['Freeze Headers & ID Column', '머리글 및 ID 열 고정'],
    'အတန်းအသစ် ထည့်မည်': ['Insert New Row', '새 행 삽입'],
    'Column အသစ် ထည့်မည်': ['Add New Column', '새 열 추가'],
    'ရွေးထားသော Column အလိုက် စီမည်': ['Sort by Selected Column', '선택한 열 기준 정렬'],
    'အကွက် Copy ကူးမည်': ['Copy Cell', '셀 복사'],
    'Paste ကပ်မည်': ['Paste Cell', '셀 붙여넣기'],
    'အောက်အကွက်သို့ ဖြည့်မည်': ['Fill Down to Next Row', '아래 행으로 채우기'],
    'AutoSum တွက်ချက်မည်': ['Calculate AutoSum', '자동 합계 계산'],
    'အကွက် ရှင်းမည်': ['Clear Cell', '셀 내용 지우기'],
    'ရွေးထားသော Row/Col ဖျက်မည်': ['Delete Selected Row/Column', '선택한 행/열 삭제'],
    'ဖျက်': ['Delete', '삭제'],
    'အကွက်ကိုနှိပ်ရွေးပါ · ဥပမာ =SUM(D1:D10) သို့ =1500+500': ['Tap a cell · e.g. =SUM(D1:D10) or =1500+500', '셀을 선택하세요 · 예: =SUM(D1:D10) 또는 =1500+500'],
    'Formula မှားနေပါသည်။ ဥပမာ =SUM(D1:D10) သို့မဟုတ် =1500+500 ဟု ရိုက်ပါ။': ['Invalid formula. Try =SUM(D1:D10) or =1500+500.', '수식이 올바르지 않습니다. 예: =SUM(D1:D10) 또는 =1500+500'],
    'ငွေအမျိုးအစား MMK, ¥ သို့မဟုတ် ₩ ရွေးပေးပါ။': ['Please choose MMK, ¥, or ₩ for currency.', '통화는 MMK, ¥, ₩ 중에서 선택해 주세요.'],
    'Copy ကူးရန် အကွက်တစ်ခုကို အရင်နှိပ်ရွေးပါ။': ['Select a cell first to copy.', '복사할 셀을 먼저 선택하세요.'],
    'Paste ကပ်ရန် အကွက်တစ်ခုကို အရင်နှိပ်ရွေးပါ။': ['Select a cell first to paste.', '붙여넣을 셀을 먼저 선택하세요.'],
    'Copy ကူးထားသော အချက်အလက် မရှိသေးပါ။': ['Nothing copied yet.', '복사된 내용이 없습니다.'],
    'အောက်သို့ဖြည့်ရန် အကွက်တစ်ခုကို ရွေးပေးပါ။': ['Select a cell above another row to Fill Down.', '아래로 채울 셀을 먼저 선택하세요.'],
    'ID နှင့် အမည် တူညီ၍ မရသောကြောင့် Fill Down မလုပ်နိုင်ပါ။': ['Cannot Fill Down on ID or Name because duplicates are not allowed.', 'ID와 이름은 중복될 수 없어 아래로 채우기를 사용할 수 없습니다.'],
    'ရှင်းလင်းရန် အကွက်တစ်ခုကို အရင်ရွေးပါ။': ['Select a cell first to clear.', '지울 셀을 먼저 선택하세요.'],
    'ဖျက်လိုသော အတန်း သို့မဟုတ် Column ကို အရင်နှိပ်ရွေးပါ။': ['Select a row or column first to delete.', '삭제할 행 또는 열을 먼저 선택하세요.'],
    'Excel (.xls) file သိမ်းပြီးပါပြီ။': ['Excel (.xls) file saved.', 'Excel (.xls) 파일이 저장되었습니다.']
  });

  // Translate any canonical Burmese UI string to target language
  function translateStr(raw, lang = currentLang) {
    if (!raw || typeof raw !== 'string') return raw;
    if (lang === 'my') return raw;
    const idx = lang === 'en' ? 0 : 1;

    const lead = raw.match(/^\s*/)[0];
    const trail = raw.match(/\s*$/)[0];
    const core = raw.trim().replace(/\s+/g, ' ');
    if (!core) return raw;

    // Fast exact dictionary hit
    if (DICT[core]) return lead + DICT[core][idx] + trail;

    // Numbered items such as Sheet Themes ("1. မူလ အဖြူ" .. "10. ကော်ဖီ")
    const numMatch = core.match(/^(\d+\.\s+)(.+)$/);
    if (numMatch && DICT[numMatch[2]]) {
      return lead + numMatch[1] + DICT[numMatch[2]][idx] + trail;
    }

    // Handle composite helper notes like baseNote + "(Owner ဖြစ်သူသာ ...)"
    for (const [rx, enRep, koRep] of PATTERNS) {
      if (rx.test(core)) {
        const rep = idx === 0 ? enRep : koRep;
        let out = core.replace(rx, rep);
        // Recursively translate inner first capture if it still contains Burmese (e.g., baseNote)
        if (/[\u1000-\u109F]/.test(out)) {
          for (const [k, pair] of Object.entries(DICT)) {
            if (out.includes(k)) out = out.split(k).join(pair[idx]);
          }
        }
        return lead + out + trail;
      }
    }

    return raw;
  }

  // Never alter user-generated data cells, large row lists, or user chat/comment bodies
  const SKIP_SELECTOR = '#tb tbody td, #hr, .chat-text, .comment-body, .proj-sheet-title, .no-i18n, pre, code, script, style';
  const origNodeText = new WeakMap();
  const origAttrMap = new WeakMap();
  let isApplying = false;

  function shouldSkipNode(node) {
    const el = node.nodeType === 1 ? node : node.parentElement;
    if (!el) return true;
    if (el.closest(SKIP_SELECTOR)) return true;
    return false;
  }

  function translateTextNode(node) {
    if (shouldSkipNode(node)) return;
    let orig = origNodeText.get(node);
    const val = node.nodeValue || '';
    if (!orig) {
      if (!/[\u1000-\u109F]/.test(val)) return;
      orig = val;
      origNodeText.set(node, orig);
    } else if (/[\u1000-\u109F]/.test(val) && val !== orig) {
      // JS updated this element with a fresh Burmese string -> update canonical source!
      orig = val;
      origNodeText.set(node, orig);
    }
    const target = translateStr(orig, currentLang);
    if (node.nodeValue !== target) node.nodeValue = target;
  }

  function translateAttrs(el) {
    if (shouldSkipNode(el)) return;
    let saved = origAttrMap.get(el);
    ['placeholder', 'title'].forEach((attr) => {
      if (!el.hasAttribute(attr)) return;
      const cur = el.getAttribute(attr) || '';
      if (!saved) {
        if (!/[\u1000-\u109F]/.test(cur)) return;
        saved = {};
        origAttrMap.set(el, saved);
      }
      if (!saved[attr]) {
        if (!/[\u1000-\u109F]/.test(cur)) return;
        saved[attr] = cur;
      } else if (/[\u1000-\u109F]/.test(cur) && cur !== saved[attr]) {
        saved[attr] = cur;
      }
      if (saved[attr]) {
        const next = translateStr(saved[attr], currentLang);
        if (cur !== next) el.setAttribute(attr, next);
      }
    });
  }

  function translateSubtree(root) {
    if (!root || isApplying) return;
    // Fast-exit before creating a TreeWalker for large data-only containers
    if (root.nodeType === 1) {
      if (root.tagName === 'TBODY' && root.parentElement && root.parentElement.id === 'tb') return;
      if (root.tagName === 'TR' && root.parentElement && root.parentElement.tagName === 'TBODY' && root.closest('#tb')) return;
      if (root.id === 'hr' || root.closest(SKIP_SELECTOR)) return;
    } else if (root.nodeType === 3) {
      if (shouldSkipNode(root)) return;
    }
    isApplying = true;
    try {
      if (root.nodeType === 3) {
        translateTextNode(root);
        return;
      }
      if (root.nodeType === 1) translateAttrs(root);
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
      let n;
      while ((n = walker.nextNode())) {
        if (n.nodeType === 3) translateTextNode(n);
        else if (n.nodeType === 1) translateAttrs(n);
      }
    } finally {
      isApplying = false;
    }
  }

  function syncLangButtons() {
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.langBtn === currentLang);
    });
  }

  function setLang(lang) {
    if (!SUPPORTED.includes(lang)) lang = 'my';
    currentLang = lang;
    try { localStorage.setItem('ms_lang', lang); } catch (e) {}
    document.documentElement.lang = lang;
    syncLangButtons();
    translateSubtree(document.body);
    if (document.title) {
      document.title = translateStr('MonthlyStatement — လစဉ်ငွေစာရင်း', lang);
    }
    try { window.dispatchEvent(new CustomEvent('ms:langchange', { detail: lang })); } catch (e) {}
  }

  // Expose globals for app.js (say, ask, prompt, showNotification)
  window.msLang = () => currentLang;
  window.msT = (s) => translateStr(s, currentLang);
  window.msSetLang = setLang;

  // Bind switcher buttons & watch dynamic DOM changes automatically
  function initI18n() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-lang-btn]');
      if (btn) setLang(btn.dataset.langBtn);
    });

    const mo = new MutationObserver((mutations) => {
      // Zero-cost fast path in default Myanmar mode; setLang walks document.body on switch
      if (isApplying || currentLang === 'my') return;
      for (const m of mutations) {
        if (m.type === 'characterData') {
          translateSubtree(m.target);
        } else if (m.type === 'attributes') {
          if (m.target.nodeType === 1) translateAttrs(m.target);
        } else if (m.addedNodes && m.addedNodes.length) {
          // Fast skip when bulk rows are added to #tb tbody or #hr
          const tgt = m.target;
          if (tgt && tgt.nodeType === 1) {
            if (tgt.id === 'hr') continue;
            if (tgt.tagName === 'TBODY' && tgt.parentElement && tgt.parentElement.id === 'tb') continue;
          }
          m.addedNodes.forEach((n) => translateSubtree(n));
        }
      }
    });
    mo.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['placeholder', 'title']
    });

    setLang(currentLang);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initI18n);
  } else {
    initI18n();
  }
})();
