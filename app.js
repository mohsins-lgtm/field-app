/* =====================================================================
   FIELD WORK REPORTING — main app (plain JavaScript, no build step)
   Screen text is in the I18N table below (English, मराठी, हिन्दी).
   ===================================================================== */
const cfg = window.APP_CONFIG;
const sb = supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);

/* ---------------------------- languages ---------------------------- */
const I18N = {
  en: {
    appName: 'Field Work', signIn: 'Sign in', signOut: 'Sign out', email: 'Email', password: 'Password',
    forgotHint: 'Forgot your password? Ask your supervisor or administrator.',
    wrongLogin: 'Wrong email or password', noConnect: 'Could not connect. Check your internet and try again.',
    notSetUp: 'Your account is not set up yet. Ask your administrator.',
    inactive: 'Your account is inactive. Ask your administrator.', language: 'Language',
    nav_home: 'Today', nav_reports: 'Monthly report', nav_team: 'Team', nav_notify: 'Notify', nav_users: 'Users',
    role_worker: 'Field worker', role_supervisor: 'Supervisor', role_main_supervisor: 'Main supervisor', role_admin: 'Admin',
    todayTitle: 'Today · {date}',
    editHint: 'Entries and photos can be added or edited until 11:59 PM IST. Past days cannot be changed.',
    attMarked: '✅ Attendance marked today at {time}', attNot: '⚠ Attendance not marked yet. It is marked when you sign in (internet needed).',
    messages: 'Messages', newCount: '{n} new', markRead: 'Mark read', supervisorDefault: 'Supervisor',
    newEntry: 'New entry', editEntry: 'Edit entry', workDone: 'Work done',
    workPlaceholder: "Type here, or press 'Start voice' and speak",
    startVoice: '🎤 Start voice', stopRecording: '⏹ Stop recording', saveEntry: 'Save entry', cancelEdit: 'Cancel edit',
    voiceLangHint: 'Language you are speaking or writing in',
    photosToday: 'Photos today', takePhoto: '📷 Take photo', uploadGallery: '🖼 Upload from gallery',
    photoLimitHint: 'Up to {n} photos per day. Camera photos get the date, time and your name stamped on them.',
    noPhotosToday: 'No photos yet today.', closedToday: 'Today is now closed for changes (after 11:59 PM IST). Your entries are still visible below.',
    todayEntries: "Today's entries", noEntriesToday: 'No entries yet today.', edit: 'Edit', delete: 'Delete',
    voiceAttached: '🔊 Voice note attached', voiceKept: 'A voice note is attached and will be kept.',
    deletePhotoConfirm: 'Delete this photo?', camera: 'Camera', gallery: 'Gallery', notToday: 'not today',
    noText: '(no text)', typed: 'Typed', voiceText: 'Voice + text', discardVoice: 'Discard voice note',
    notReviewed: 'Not reviewed', reviewed: 'Reviewed', approved: 'Approved', changesRequested: 'Changes requested',
    entryUpdated: 'Entry updated', entrySaved: 'Entry saved',
    savedOffline: 'Saved on this phone. It will upload when internet returns.',
    stopFirst: 'Stop the voice recording first.', writeFirst: 'Write or speak something first.',
    voiceNeedsNet: 'Voice notes need internet. Save as text now, or record again later.',
    micDenied: 'Microphone permission was denied. Allow it in phone settings.',
    speechErr: 'Speech-to-text: {err}. The recording is still being saved.',
    liveNoSupport: 'Live text is not supported on this browser. The voice note is saved; type the text too.',
    closedChanges: 'Today is closed for changes (after 11:59 PM IST).', closedPhotos: 'Today is closed for photos (after 11:59 PM IST).',
    photosNeedNet: 'Photos need internet to upload. Try again when connected.',
    photoLimit: 'Limit of {n} photos per day reached.', savingPhoto: 'Saving photo…', photoSaved: 'Photo saved',
    offlineFail: 'An offline {what} could not be uploaded: {err}', what_entry: 'entry', what_att: 'attendance',
    notAllowed: 'Not allowed. Today may be closed for changes (after 11:59 PM IST), or this item is not yours.',
    genericErr: 'Something went wrong. Please try again.', loadErr: 'Could not load entries: {err}',
    banner_offline: 'No internet. {n} item(s) saved on this phone. Keep working; it will upload later.',
    banner_offline0: 'No internet. Keep working; entries will be saved on this phone.',
    banner_uploading: '{n} item(s) saved on this phone, uploading…',
    micPermission: 'Microphone', pickPerson: 'Choose a person.',
    reportTitle: 'Monthly Work Report', person: 'Person', me: '(me)', month: 'Month', showReport: 'Show report',
    savePdf: 'Save as PDF / Print', pdfHint: '"Save as PDF" opens the print window. Choose "Save as PDF" as the printer.',
    loading: 'Loading…', closesIn: 'Entries close in {time}', closedNow: 'Closed for today', preparing: 'Preparing report…', name: 'Name', village: 'Village', year: 'Year',
    daysPresent: 'Days present', daysActivity: 'Days with activity', entriesCount: 'Entries', photosCount: 'Photos',
    noLoginDay: 'No login recorded', voiceNoteReport: '🔊 Voice note attached', flagged: 'flagged',
    workerSig: 'Worker signature: ____________________', supSig: 'Supervisor review: ____________________',
    noActivity: 'No activity recorded for this month.', couldNotLoadPerson: 'Could not load this person.',
    teamTitle: 'Team', dateLbl: 'Date', show: 'Show', monthForExcel: 'Month for Excel', downloadExcel: 'Download Excel',
    excelDone: 'Excel downloaded. It can also be imported into Google Sheets.', chooseMonth: 'Choose a month',
    couldNotExport: 'Could not export: {err}', workersCount: '{n} workers', presentLbl: 'Present', absentLbl: 'Absent',
    entriesLbl: 'Entries', photosLbl: 'Photos', loginLbl: 'Login', absentBadge: 'Absent',
    markReviewed: 'Mark reviewed', unmarkReviewed: 'Unmark reviewed', approve: 'Approve', requestChanges: 'Request changes',
    changePrompt: 'What should the worker change or add?', noEntriesDay: 'No entries for this day.', saved: 'Saved',
    sendTitle: 'Send notification', selectAll: 'Select all', clear: 'Clear', nSelected: '{n} selected',
    msgLabel: 'Message', msgPlaceholder: 'Write in Marathi, Hindi or English', send: 'Send',
    recentSent: 'Recently sent', nothingSent: 'Nothing sent yet.', selectOne: 'Select at least one person',
    writeMsgFirst: 'Write a message first', sentTo: 'Sent to {n} people', noPeople: 'No people to message.',
    sentMeta: '{when} · sent to {n} · read by {r}',
    usersTitle: 'Users', addUser: 'Add a user', fullNameReq: 'Full name *', emailReq: 'Email * (this is the login)',
    phoneReq: 'Phone * (10 digits)', passwordMin: 'Password (min 8)', roleLbl: 'Role', reportsTo: 'Reports to',
    noneOpt: '— none —', villageLbl: 'Village', createUser: 'Create user',
    orderHint: 'Order matters: create main supervisors first, then supervisors (Reports to = a main supervisor), then workers (Reports to = a supervisor).',
    bulkTitle: 'Add many users at once (CSV file)',
    bulkHint: 'Download the template, fill one row per person, then upload it. Required: full name, email, phone. The email is the login. Leave password blank to generate one automatically; the results file lists generated passwords.',
    downloadTemplate: 'Download template', chooseCsv: 'Choose CSV file', checkPreview: 'Check and preview',
    colRow: 'Row', colName: 'Name', colEmail: 'Email', colPhone: 'Phone', colRole: 'Role', colReports: 'Reports to',
    colCheck: 'Check', colStatus: 'Status', colActive: 'Active',
    importBtn: 'Create {n} users', importing: 'Creating {i} of {n}…',
    importDone: 'Done: {ok} created, {fail} failed.', downloadResults: 'Download results file',
    resultsWarn: 'The results file contains passwords. Share them privately and delete the file afterwards.',
    noRowsCsv: 'No rows found in the file.', csvBad: 'Could not read the file. Save it as CSV and try again.',
    okCheck: 'OK', allUsers: 'All users ({n})', statusActive: 'Active', statusInactive: 'Inactive',
    deactivate: 'Deactivate', activate: 'Activate', resetPw: 'Reset password', newPwPrompt: 'New password (at least 8 characters)',
    updated: 'Updated', pwChanged: 'Password changed', userCreated: 'User created',
    errName: 'Full name is required', errEmail: 'A valid email is required', errEmailDup: 'Email appears twice in the file',
    errPhone: 'Phone must have 10 digits', errRole: 'Role must be worker, supervisor, main_supervisor or admin',
    errBoss: '"Reports to" email not found', errExisting: 'This email already has an account',
    errCreateFailed: 'Could not create this user',
    fileTooBig: 'This recording or photo is too large. Keep voice notes under about 10 minutes.',
  },
  mr: {
    appName: 'फील्ड वर्क', signIn: 'साइन इन करा', signOut: 'बाहेर पडा', email: 'ईमेल', password: 'पासवर्ड',
    forgotHint: 'पासवर्ड विसरलात? तुमच्या पर्यवेक्षकाला किंवा प्रशासकाला विचारा.',
    wrongLogin: 'चुकीचा ईमेल किंवा पासवर्ड', noConnect: 'कनेक्ट होऊ शकले नाही. इंटरनेट तपासून पुन्हा प्रयत्न करा.',
    notSetUp: 'तुमचे खाते अजून तयार झालेले नाही. प्रशासकाला विचारा.',
    inactive: 'तुमचे खाते बंद आहे. प्रशासकाला विचारा.', language: 'भाषा',
    nav_home: 'आजचे काम', nav_reports: 'मासिक अहवाल', nav_team: 'टीम', nav_notify: 'सूचना पाठवा', nav_users: 'वापरकर्ते',
    role_worker: 'क्षेत्र कर्मचारी', role_supervisor: 'पर्यवेक्षक', role_main_supervisor: 'मुख्य पर्यवेक्षक', role_admin: 'प्रशासक',
    todayTitle: 'आजचे काम · {date}',
    editHint: 'नोंदी आणि फोटो रात्री 11:59 (IST) पर्यंत जोडता किंवा बदलता येतील. मागील दिवस बदलता येत नाहीत.',
    attMarked: '✅ आज {time} वाजता हजेरी नोंदवली', attNot: '⚠ हजेरी अजून नोंदवलेली नाही. साइन इन केल्यावर नोंदवली जाते (इंटरनेट आवश्यक).',
    messages: 'संदेश', newCount: '{n} नवीन', markRead: 'वाचले म्हणून चिन्हांकित करा', supervisorDefault: 'पर्यवेक्षक',
    newEntry: 'नवीन नोंद', editEntry: 'नोंद बदला', workDone: 'केलेले काम',
    workPlaceholder: "येथे टाइप करा, किंवा 'आवाज सुरू करा' दाबून बोला",
    startVoice: '🎤 आवाज सुरू करा', stopRecording: '⏹ रेकॉर्डिंग थांबवा', saveEntry: 'नोंद जतन करा', cancelEdit: 'बदल रद्द करा',
    voiceLangHint: 'तुम्ही कोणत्या भाषेत बोलत किंवा लिहित आहात',
    photosToday: 'आजचे फोटो', takePhoto: '📷 फोटो काढा', uploadGallery: '🖼 गॅलरीमधून अपलोड करा',
    photoLimitHint: 'दररोज जास्तीत जास्त {n} फोटो. कॅमेऱ्याच्या फोटोवर तारीख, वेळ आणि तुमचे नाव येते.',
    noPhotosToday: 'आज अजून फोटो नाहीत.', closedToday: 'आजची नोंद आता बंद झाली आहे (रात्री 11:59 नंतर). तुमच्या नोंदी खाली दिसत आहेत.',
    todayEntries: 'आजच्या नोंदी', noEntriesToday: 'आज अजून नोंदी नाहीत.', edit: 'बदला', delete: 'हटवा',
    voiceAttached: '🔊 आवाज नोंद जोडली आहे', voiceKept: 'आवाज नोंद जोडलेली आहे आणि ठेवली जाईल.',
    deletePhotoConfirm: 'हा फोटो हटवायचा?', camera: 'कॅमेरा', gallery: 'गॅलरी', notToday: 'आज नाही',
    noText: '(मजकूर नाही)', typed: 'टाइप केले', voiceText: 'आवाज + मजकूर', discardVoice: 'आवाज नोंद रद्द करा',
    notReviewed: 'अजून तपासलेले नाही', reviewed: 'तपासले', approved: 'मंजूर', changesRequested: 'बदल सुचवले',
    entryUpdated: 'नोंद बदलली', entrySaved: 'नोंद जतन झाली',
    savedOffline: 'फोनवर जतन झाली. इंटरनेट आल्यावर अपलोड होईल.',
    stopFirst: 'आधी आवाज रेकॉर्डिंग थांबवा.', writeFirst: 'आधी काहीतरी लिहा किंवा बोला.',
    voiceNeedsNet: 'आवाज नोंदीसाठी इंटरनेट लागते. आता मजकूर जतन करा किंवा नंतर पुन्हा रेकॉर्ड करा.',
    micDenied: 'मायक्रोफोनची परवानगी नाकारली. फोन सेटिंग्जमध्ये परवानगी द्या.',
    speechErr: 'बोलण्यातून मजकूर: {err}. रेकॉर्डिंग तरीही जतन होत आहे.',
    liveNoSupport: 'या ब्राउझरमध्ये थेट मजकूर सुविधा नाही. आवाज नोंद जतन झाली; मजकूरही टाइप करा.',
    closedChanges: 'आजची नोंद बंद झाली आहे (रात्री 11:59 नंतर).', closedPhotos: 'आजसाठी फोटो बंद झाले आहेत (रात्री 11:59 नंतर).',
    photosNeedNet: 'फोटो अपलोडसाठी इंटरनेट लागते. कनेक्ट झाल्यावर पुन्हा प्रयत्न करा.',
    photoLimit: 'दररोजची {n} फोटोंची मर्यादा संपली.', savingPhoto: 'फोटो जतन होत आहे…', photoSaved: 'फोटो जतन झाला',
    offlineFail: 'ऑफलाइन {what} अपलोड होऊ शकली नाही: {err}', what_entry: 'नोंद', what_att: 'हजेरी',
    notAllowed: 'परवानगी नाही. आजची नोंद बंद झाली असू शकते (रात्री 11:59 नंतर), किंवा ही नोंद तुमची नाही.',
    genericErr: 'काहीतरी चुकले. पुन्हा प्रयत्न करा.', loadErr: 'नोंदी लोड होऊ शकल्या नाहीत: {err}',
    banner_offline: 'इंटरनेट नाही. फोनवर {n} नोंदी जतन आहेत. काम सुरू ठेवा; नंतर अपलोड होतील.',
    banner_offline0: 'इंटरनेट नाही. नोंदी फोनवर जतन होतील.',
    banner_uploading: 'फोनवर {n} नोंदी जतन आहेत, अपलोड होत आहेत…',
    micPermission: 'मायक्रोफोन', pickPerson: 'एक व्यक्ती निवडा.',
    reportTitle: 'मासिक कामाचा अहवाल', person: 'व्यक्ती', me: '(मी)', month: 'महिना', showReport: 'अहवाल दाखवा',
    savePdf: 'PDF म्हणून जतन / छापा', pdfHint: '"PDF म्हणून जतन" छपाई विंडो उघडते. प्रिंटर म्हणून "Save as PDF" निवडा.',
    loading: 'लोड होत आहे…', closesIn: 'नोंदी {time} मध्ये बंद होतील', closedNow: 'आजसाठी बंद', preparing: 'अहवाल तयार होत आहे…', name: 'नाव', village: 'गाव', year: 'वर्ष',
    daysPresent: 'हजर दिवस', daysActivity: 'कामाचे दिवस', entriesCount: 'नोंदी', photosCount: 'फोटो',
    noLoginDay: 'लॉगिन नोंद नाही', voiceNoteReport: '🔊 आवाज नोंद जोडली', flagged: 'चिन्हांकित',
    workerSig: 'कर्मचाऱ्याची सही: ____________________', supSig: 'पर्यवेक्षकाची तपासणी: ____________________',
    noActivity: 'या महिन्यात नोंद नाही.', couldNotLoadPerson: 'ही व्यक्ती लोड होऊ शकली नाही.',
    teamTitle: 'टीम', dateLbl: 'तारीख', show: 'दाखवा', monthForExcel: 'एक्सेलसाठी महिना', downloadExcel: 'एक्सेल डाउनलोड करा',
    excelDone: 'एक्सेल डाउनलोड झाले. Google Sheets मध्येही आयात करता येते.', chooseMonth: 'महिना निवडा',
    couldNotExport: 'निर्यात होऊ शकला नाही: {err}', workersCount: '{n} कर्मचारी', presentLbl: 'उपस्थित', absentLbl: 'अनुपस्थित',
    entriesLbl: 'नोंदी', photosLbl: 'फोटो', loginLbl: 'लॉगिन', absentBadge: 'अनुपस्थित',
    markReviewed: 'तपासले म्हणून चिन्हांकित', unmarkReviewed: 'तपासणी रद्द करा', approve: 'मंजूर करा', requestChanges: 'बदल सुचवा',
    changePrompt: 'कर्मचाऱ्याने काय बदलावे किंवा जोडावे?', noEntriesDay: 'या दिवशी नोंदी नाहीत.', saved: 'जतन झाले',
    sendTitle: 'सूचना पाठवा', selectAll: 'सर्व निवडा', clear: 'साफ करा', nSelected: '{n} निवडले',
    msgLabel: 'संदेश', msgPlaceholder: 'मराठी, हिंदी किंवा इंग्रजीत लिहा', send: 'पाठवा',
    recentSent: 'अलीकडे पाठवलेले', nothingSent: 'अजून काहीही पाठवलेले नाही.', selectOne: 'किमान एक व्यक्ती निवडा',
    writeMsgFirst: 'आधी संदेश लिहा', sentTo: '{n} जणांना पाठवले', noPeople: 'संदेश पाठवण्यासाठी कोणी नाही.',
    sentMeta: '{when} · {n} जणांना पाठवले · {r} जणांनी वाचले',
    usersTitle: 'वापरकर्ते', addUser: 'वापरकर्ता जोडा', fullNameReq: 'पूर्ण नाव *', emailReq: 'ईमेल * (हाच लॉगिन आहे)',
    phoneReq: 'फोन * (10 अंकी)', passwordMin: 'पासवर्ड (किमान 8)', roleLbl: 'भूमिका', reportsTo: 'अहवाल कोणाला',
    noneOpt: '— काही नाही —', villageLbl: 'गाव', createUser: 'वापरकर्ता तयार करा',
    orderHint: 'क्रम महत्त्वाचा आहे: आधी मुख्य पर्यवेक्षक, मग पर्यवेक्षक, मग कर्मचारी तयार करा.',
    bulkTitle: 'अनेक वापरकर्ते एकदम जोडा (CSV फाइल)',
    bulkHint: 'टेम्पलेट डाउनलोड करा, प्रत्येक व्यक्तीसाठी एक ओळ भरा, मग अपलोड करा. आवश्यक: पूर्ण नाव, ईमेल, फोन. ईमेल हाच लॉगिन आहे. पासवर्ड रिकामा ठेवल्यास आपोआप तयार होईल; निकाल फाइलमध्ये तो दिसेल.',
    downloadTemplate: 'टेम्पलेट डाउनलोड करा', chooseCsv: 'CSV फाइल निवडा', checkPreview: 'तपासा आणि पूर्वावलोकन',
    colRow: 'ओळ', colName: 'नाव', colEmail: 'ईमेल', colPhone: 'फोन', colRole: 'भूमिका', colReports: 'अहवाल कोणाला',
    colCheck: 'तपासणी', colStatus: 'स्थिती', colActive: 'सक्रिय',
    importBtn: '{n} वापरकर्ते तयार करा', importing: '{i}/{n} तयार होत आहेत…',
    importDone: 'पूर्ण: {ok} तयार, {fail} अयशस्वी.', downloadResults: 'निकाल फाइल डाउनलोड करा',
    resultsWarn: 'निकाल फाइलमध्ये पासवर्ड आहेत. ते खाजगीपणे द्या आणि नंतर फाइल हटवा.',
    noRowsCsv: 'फाइलमध्ये ओळी नाहीत.', csvBad: 'फाइल वाचता आली नाही. CSV म्हणून जतन करून पुन्हा प्रयत्न करा.',
    okCheck: 'ठीक', allUsers: 'सर्व वापरकर्ते ({n})', statusActive: 'सक्रिय', statusInactive: 'निष्क्रिय',
    deactivate: 'बंद करा', activate: 'सुरू करा', resetPw: 'पासवर्ड बदला', newPwPrompt: 'नवा पासवर्ड (किमान 8 अक्षरे)',
    updated: 'अद्ययावत केले', pwChanged: 'पासवर्ड बदलला', userCreated: 'वापरकर्ता तयार',
    errName: 'पूर्ण नाव आवश्यक आहे', errEmail: 'वैध ईमेल आवश्यक आहे', errEmailDup: 'ईमेल फाइलमध्ये दोनदा आहे',
    errPhone: 'फोन 10 अंकी असावा', errRole: 'भूमिका worker, supervisor, main_supervisor किंवा admin असावी',
    errBoss: '"अहवाल कोणाला" ईमेल सापडला नाही', errExisting: 'या ईमेलचे खाते आधीच आहे',
    errCreateFailed: 'हा वापरकर्ता तयार होऊ शकला नाही',
    fileTooBig: 'ही नोंद किंवा फोटो खूप मोठा आहे. आवाज नोंद सुमारे 10 मिनिटांपेक्षा कमी ठेवा.',
  },
  hi: {
    appName: 'फ़ील्ड वर्क', signIn: 'साइन इन करें', signOut: 'साइन आउट', email: 'ईमेल', password: 'पासवर्ड',
    forgotHint: 'पासवर्ड भूल गए? अपने पर्यवेक्षक या प्रशासक से पूछें।',
    wrongLogin: 'गलत ईमेल या पासवर्ड', noConnect: 'कनेक्ट नहीं हो सका। इंटरनेट जाँचकर फिर कोशिश करें।',
    notSetUp: 'आपका खाता अभी तैयार नहीं है। प्रशासक से पूछें।',
    inactive: 'आपका खाता निष्क्रिय है। प्रशासक से पूछें।', language: 'भाषा',
    nav_home: 'आज का काम', nav_reports: 'मासिक रिपोर्ट', nav_team: 'टीम', nav_notify: 'सूचना भेजें', nav_users: 'उपयोगकर्ता',
    role_worker: 'क्षेत्र कर्मी', role_supervisor: 'पर्यवेक्षक', role_main_supervisor: 'मुख्य पर्यवेक्षक', role_admin: 'प्रशासक',
    todayTitle: 'आज का काम · {date}',
    editHint: 'प्रविष्टियाँ और फ़ोटो रात 11:59 बजे (IST) तक जोड़े या बदले जा सकते हैं। पिछले दिन नहीं बदले जा सकते।',
    attMarked: '✅ आज {time} बजे उपस्थिति दर्ज', attNot: '⚠ उपस्थिति अभी दर्ज नहीं है। साइन इन करने पर दर्ज होती है (इंटरनेट चाहिए)।',
    messages: 'संदेश', newCount: '{n} नए', markRead: 'पढ़ा हुआ चिह्नित करें', supervisorDefault: 'पर्यवेक्षक',
    newEntry: 'नई प्रविष्टि', editEntry: 'प्रविष्टि बदलें', workDone: 'किया गया काम',
    workPlaceholder: "यहाँ लिखें, या 'आवाज़ शुरू करें' दबाकर बोलें",
    startVoice: '🎤 आवाज़ शुरू करें', stopRecording: '⏹ रिकॉर्डिंग रोकें', saveEntry: 'प्रविष्टि सेव करें', cancelEdit: 'बदलाव रद्द करें',
    voiceLangHint: 'आप किस भाषा में बोल या लिख रहे हैं',
    photosToday: 'आज के फ़ोटो', takePhoto: '📷 फ़ोटो लें', uploadGallery: '🖼 गैलरी से अपलोड करें',
    photoLimitHint: 'प्रतिदिन अधिकतम {n} फ़ोटो। कैमरे के फ़ोटो पर तारीख, समय और आपका नाम अंकित होता है।',
    noPhotosToday: 'आज अभी कोई फ़ोटो नहीं।', closedToday: 'आज के लिए बदलाव बंद हो गए हैं (रात 11:59 के बाद)। आपकी प्रविष्टियाँ नीचे दिख रही हैं।',
    todayEntries: 'आज की प्रविष्टियाँ', noEntriesToday: 'आज अभी कोई प्रविष्टि नहीं।', edit: 'बदलें', delete: 'हटाएँ',
    voiceAttached: '🔊 आवाज़ नोट जुड़ा है', voiceKept: 'आवाज़ नोट जुड़ा है और रखा जाएगा।',
    deletePhotoConfirm: 'यह फ़ोटो हटाएँ?', camera: 'कैमरा', gallery: 'गैलरी', notToday: 'आज का नहीं',
    noText: '(कोई पाठ नहीं)', typed: 'टाइप किया', voiceText: 'आवाज़ + पाठ', discardVoice: 'आवाज़ नोट हटाएँ',
    notReviewed: 'अभी जाँचा नहीं गया', reviewed: 'जाँचा गया', approved: 'स्वीकृत', changesRequested: 'बदलाव माँगे गए',
    entryUpdated: 'प्रविष्टि बदली गई', entrySaved: 'प्रविष्टि सेव हुई',
    savedOffline: 'फ़ोन में सेव हुई। इंटरनेट आने पर अपलोड होगी।',
    stopFirst: 'पहले रिकॉर्डिंग रोकें।', writeFirst: 'पहले कुछ लिखें या बोलें।',
    voiceNeedsNet: 'आवाज़ नोट के लिए इंटरनेट चाहिए। अभी पाठ सेव करें या बाद में फिर रिकॉर्ड करें।',
    micDenied: 'माइक्रोफ़ोन की अनुमति नहीं मिली। फ़ोन सेटिंग्स में अनुमति दें।',
    speechErr: 'बोली से पाठ: {err}। रिकॉर्डिंग फिर भी सेव हो रही है।',
    liveNoSupport: 'इस ब्राउज़र में लाइव पाठ सुविधा नहीं है। आवाज़ नोट सेव है; पाठ भी लिखें।',
    closedChanges: 'आज के बदलाव बंद हो गए हैं (रात 11:59 के बाद)।', closedPhotos: 'आज के लिए फ़ोटो बंद हो गए हैं (रात 11:59 के बाद)।',
    photosNeedNet: 'फ़ोटो अपलोड के लिए इंटरनेट चाहिए। जुड़ने पर फिर कोशिश करें।',
    photoLimit: 'प्रतिदिन {n} फ़ोटो की सीमा पूरी हो गई।', savingPhoto: 'फ़ोटो सेव हो रहा है…', photoSaved: 'फ़ोटो सेव हुआ',
    offlineFail: 'ऑफ़लाइन {what} अपलोड नहीं हो सकी: {err}', what_entry: 'प्रविष्टि', what_att: 'उपस्थिति',
    notAllowed: 'अनुमति नहीं। आज के बदलाव बंद हो सकते हैं (रात 11:59 के बाद), या यह आपकी नहीं है।',
    genericErr: 'कुछ गड़बड़ हुई। कृपया फिर कोशिश करें।', loadErr: 'प्रविष्टियाँ लोड नहीं हो सकीं: {err}',
    banner_offline: 'इंटरनेट नहीं है। फ़ोन में {n} आइटम सेव हैं। काम जारी रखें; बाद में अपलोड होंगे।',
    banner_offline0: 'इंटरनेट नहीं है। प्रविष्टियाँ फ़ोन में सेव होंगी।',
    banner_uploading: 'फ़ोन में {n} आइटम सेव हैं, अपलोड हो रहे हैं…',
    micPermission: 'माइक्रोफ़ोन', pickPerson: 'एक व्यक्ति चुनें।',
    reportTitle: 'मासिक कार्य रिपोर्ट', person: 'व्यक्ति', me: '(मैं)', month: 'महीना', showReport: 'रिपोर्ट दिखाएँ',
    savePdf: 'PDF के रूप में सेव / प्रिंट', pdfHint: '"PDF के रूप में सेव" प्रिंट विंडो खोलता है। प्रिंटर के रूप में "Save as PDF" चुनें।',
    loading: 'लोड हो रहा है…', closesIn: 'प्रविष्टियाँ {time} में बंद होंगी', closedNow: 'आज के लिए बंद', preparing: 'रिपोर्ट तैयार हो रही है…', name: 'नाम', village: 'गाँव', year: 'वर्ष',
    daysPresent: 'उपस्थित दिन', daysActivity: 'गतिविधि वाले दिन', entriesCount: 'प्रविष्टियाँ', photosCount: 'फ़ोटो',
    noLoginDay: 'लॉगिन दर्ज नहीं', voiceNoteReport: '🔊 आवाज़ नोट जुड़ा', flagged: 'चिह्नित',
    workerSig: 'कर्मी के हस्ताक्षर: ____________________', supSig: 'पर्यवेक्षक की जाँच: ____________________',
    noActivity: 'इस महीने कोई गतिविधि दर्ज नहीं।', couldNotLoadPerson: 'यह व्यक्ति लोड नहीं हो सका।',
    teamTitle: 'टीम', dateLbl: 'तारीख', show: 'दिखाएँ', monthForExcel: 'एक्सेल के लिए महीना', downloadExcel: 'एक्सेल डाउनलोड करें',
    excelDone: 'एक्सेल डाउनलोड हुई। इसे Google Sheets में भी आयात कर सकते हैं।', chooseMonth: 'महीना चुनें',
    couldNotExport: 'निर्यात नहीं हो सका: {err}', workersCount: '{n} कर्मी', presentLbl: 'उपस्थित', absentLbl: 'अनुपस्थित',
    entriesLbl: 'प्रविष्टियाँ', photosLbl: 'फ़ोटो', loginLbl: 'लॉगिन', absentBadge: 'अनुपस्थित',
    markReviewed: 'जाँचा गया चिह्नित करें', unmarkReviewed: 'जाँच हटाएँ', approve: 'स्वीकृत करें', requestChanges: 'बदलाव माँगें',
    changePrompt: 'कर्मी को क्या बदलना या जोड़ना है?', noEntriesDay: 'इस दिन कोई प्रविष्टि नहीं।', saved: 'सेव हुआ',
    sendTitle: 'सूचना भेजें', selectAll: 'सभी चुनें', clear: 'साफ़ करें', nSelected: '{n} चुने गए',
    msgLabel: 'संदेश', msgPlaceholder: 'मराठी, हिन्दी या अंग्रेज़ी में लिखें', send: 'भेजें',
    recentSent: 'हाल में भेजे गए', nothingSent: 'अभी तक कुछ नहीं भेजा।', selectOne: 'कम से कम एक व्यक्ति चुनें',
    writeMsgFirst: 'पहले संदेश लिखें', sentTo: '{n} लोगों को भेजा', noPeople: 'संदेश भेजने के लिए कोई नहीं।',
    sentMeta: '{when} · {n} को भेजा · {r} ने पढ़ा',
    usersTitle: 'उपयोगकर्ता', addUser: 'उपयोगकर्ता जोड़ें', fullNameReq: 'पूरा नाम *', emailReq: 'ईमेल * (यही लॉगिन है)',
    phoneReq: 'फ़ोन * (10 अंक)', passwordMin: 'पासवर्ड (कम से कम 8)', roleLbl: 'भूमिका', reportsTo: 'रिपोर्ट किसे',
    noneOpt: '— कोई नहीं —', villageLbl: 'गाँव', createUser: 'उपयोगकर्ता बनाएँ',
    orderHint: 'क्रम मायने रखता है: पहले मुख्य पर्यवेक्षक, फिर पर्यवेक्षक, फिर कर्मी बनाएँ।',
    bulkTitle: 'कई उपयोगकर्ता एक साथ जोड़ें (CSV फ़ाइल)',
    bulkHint: 'टेम्पलेट डाउनलोड करें, हर व्यक्ति के लिए एक पंक्ति भरें, फिर अपलोड करें। अनिवार्य: पूरा नाम, ईमेल, फ़ोन। ईमेल ही लॉगिन है। पासवर्ड खाली छोड़ने पर अपने-आप बनेगा; परिणाम फ़ाइल में दिखेगा।',
    downloadTemplate: 'टेम्पलेट डाउनलोड करें', chooseCsv: 'CSV फ़ाइल चुनें', checkPreview: 'जाँचें और पूर्वावलोकन',
    colRow: 'पंक्ति', colName: 'नाम', colEmail: 'ईमेल', colPhone: 'फ़ोन', colRole: 'भूमिका', colReports: 'रिपोर्ट किसे',
    colCheck: 'जाँच', colStatus: 'स्थिति', colActive: 'सक्रिय',
    importBtn: '{n} उपयोगकर्ता बनाएँ', importing: '{i}/{n} बनाए जा रहे हैं…',
    importDone: 'पूर्ण: {ok} बने, {fail} असफल।', downloadResults: 'परिणाम फ़ाइल डाउनलोड करें',
    resultsWarn: 'परिणाम फ़ाइल में पासवर्ड हैं। इन्हें निजी तौर पर दें और बाद में फ़ाइल हटा दें।',
    noRowsCsv: 'फ़ाइल में कोई पंक्ति नहीं मिली।', csvBad: 'फ़ाइल नहीं पढ़ी जा सकी। इसे CSV के रूप में सेव करके फिर कोशिश करें।',
    okCheck: 'ठीक', allUsers: 'सभी उपयोगकर्ता ({n})', statusActive: 'सक्रिय', statusInactive: 'निष्क्रिय',
    deactivate: 'निष्क्रिय करें', activate: 'सक्रिय करें', resetPw: 'पासवर्ड रीसेट करें', newPwPrompt: 'नया पासवर्ड (कम से कम 8 अक्षर)',
    updated: 'अपडेट हुआ', pwChanged: 'पासवर्ड बदला गया', userCreated: 'उपयोगकर्ता बना',
    errName: 'पूरा नाम आवश्यक है', errEmail: 'वैध ईमेल आवश्यक है', errEmailDup: 'ईमेल फ़ाइल में दो बार है',
    errPhone: 'फ़ोन 10 अंकों का होना चाहिए', errRole: 'भूमिका worker, supervisor, main_supervisor या admin होनी चाहिए',
    errBoss: '"रिपोर्ट किसे" ईमेल नहीं मिला', errExisting: 'इस ईमेल का खाता पहले से है',
    errCreateFailed: 'यह उपयोगकर्ता नहीं बन सका',
    fileTooBig: 'यह रिकॉर्डिंग या फ़ोटो बहुत बड़ा है। आवाज़ नोट लगभग 10 मिनट से कम रखें।',
  },
};
const LOCALE = { en: 'en-IN', mr: 'mr-IN', hi: 'hi-IN' };
const LANG_NAMES = { en: 'English', mr: 'मराठी', hi: 'हिन्दी' };
let uiLang = localStorage.getItem('fwr_lang') || cfg.DEFAULT_LANGUAGE || 'en';
if (!I18N[uiLang]) uiLang = 'en';

// Translate a key; {name} placeholders are replaced from vars.
function t(key, vars) {
  let s = I18N[uiLang][key] ?? I18N.en[key] ?? key;
  if (vars) for (const k in vars) s = s.split('{' + k + '}').join(vars[k]);
  return s;
}
// Languages used for the work entries themselves (also English by default).
const ENTRY_LANGS = { en: 'English', mr: 'मराठी (Marathi)', hi: 'हिन्दी (Hindi)' };
const SPEECH_LANG = { en: 'en-IN', mr: 'mr-IN', hi: 'hi-IN' };
const ROLE_RANK = { main_supervisor: 1, admin: 1, supervisor: 2, worker: 3 };
const ROLES = ['worker', 'supervisor', 'main_supervisor', 'admin'];
const roleLabel = (role) => t('role_' + role);

/* ---------------------------- state & helpers ---------------------------- */
const $ = (sel) => document.querySelector(sel);
const app = $('#app');
const LOCK_MINUTE = 23 * 60 + 59; // 11:59 PM IST
const OUTBOX_KEY = 'fwr_outbox';

let me = null;
let state = { editing: null, pendingAudio: null, recorder: null, recognizer: null, chunks: [], todayLogs: [] };

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function toast(msg, isError) {
  const el = $('#toast');
  el.textContent = msg;
  el.className = 'toast show' + (isError ? ' err' : '');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => (el.className = 'toast'), 3500);
}
function friendly(err) {
  const m = (err && err.message) || '';
  if (/row-level security|policy|Only supervisors|cannot change/i.test(m)) return t('notAllowed');
  return m || t('genericErr');
}
function dateIST(d) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
}
function todayIST() { return dateIST(new Date()); }
function minutesIST() {
  const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
  return (+p.find((x) => x.type === 'hour').value) * 60 + (+p.find((x) => x.type === 'minute').value);
}
// Entries and photos can be added only for today (IST), before 11:59 PM IST.
function editable(d = todayIST()) { return d === todayIST() && minutesIST() < LOCK_MINUTE; }
function fmtDate(iso) { const [y, m, d] = iso.split('-'); return `${d}-${m}-${y}`; }
function fmtDateTime(ts) {
  return new Date(ts).toLocaleString(LOCALE[uiLang], { timeZone: 'Asia/Kolkata', day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}
function fmtTime(ts) { return new Date(ts).toLocaleTimeString(LOCALE[uiLang], { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' }); }
function groupBy(arr, key) { return arr.reduce((m, x) => ((m[x[key]] ||= []).push(x), m), {}); }
function countBy(arr, key) { return arr.reduce((m, x) => ((m[x[key]] = (m[x[key]] || 0) + 1), m), {}); }
async function signedUrls(bucket, paths) {
  const clean = [...new Set(paths.filter(Boolean))];
  if (!clean.length) return {};
  const { data } = await sb.storage.from(bucket).createSignedUrls(clean, 3600);
  return Object.fromEntries((data || []).filter((x) => x.signedUrl).map((x) => [x.path, x.signedUrl]));
}
function statusBadges(r) {
  const out = [];
  out.push(r.review_status === 'reviewed' ? `<span class="badge ok">${t('reviewed')}</span>` : `<span class="badge">${t('notReviewed')}</span>`);
  if (r.approval_status === 'approved') out.push(`<span class="badge ok">${t('approved')}</span>`);
  if (r.approval_status === 'changes_requested') {
    out.push(`<span class="badge warn">${t('changesRequested')}${r.review_comment ? ': ' + esc(r.review_comment) : ''}</span>`);
  }
  return out.join('');
}
function entryCard(l, audio, actions = '', title = '') {
  return `<article class="entry">
    <div class="meta">${title ? `<strong>${esc(title)}</strong> · ` : ''}${fmtTime(l.created_at)} · ${ENTRY_LANGS[l.language] || ''} · ${l.input_method === 'voice' ? t('voiceText') : t('typed')}</div>
    <p class="body">${esc(l.body) || `<em>${t('noText')}</em>`}</p>
    ${l.audio_path && audio[l.audio_path] ? `<audio controls preload="none" src="${audio[l.audio_path]}"></audio>` : ''}
    <div class="status">${statusBadges(l)}</div>
    ${actions ? `<div class="row">${actions}</div>` : ''}
  </article>`;
}

/* ---------------------------- language switcher ---------------------------- */
function applyStaticTexts() {
  document.documentElement.lang = uiLang;
  document.title = t('appName');
  $('#brand').textContent = t('appName');
  $('#logout').textContent = t('signOut');
  const sel = $('#ui-lang');
  sel.value = uiLang;
  sel.setAttribute('aria-label', t('language'));
  sel.title = t('language');
}
function buildLanguageSwitcher() {
  const sel = document.createElement('select');
  sel.id = 'ui-lang';
  sel.className = 'lang-select';
  sel.innerHTML = Object.entries(LANG_NAMES).map(([k, v]) => `<option value="${k}">${v}</option>`).join('');
  sel.onchange = () => {
    uiLang = sel.value;
    localStorage.setItem('fwr_lang', uiLang);
    applyStaticTexts();
    if (me) route(); else renderLogin();
  };
  $('.topbar').insertBefore(sel, $('#logout'));
}

/* ---------------------------- outbox (offline queue) ---------------------------- */
function getOutbox() { try { return JSON.parse(localStorage.getItem(OUTBOX_KEY) || '[]'); } catch { return []; } }
function setOutbox(list) { localStorage.setItem(OUTBOX_KEY, JSON.stringify(list)); updateOutboxBanner(); }
function queue(item) { setOutbox([...getOutbox(), { ...item, qid: crypto.randomUUID() }]); }
function updateOutboxBanner() {
  const n = getOutbox().length;
  const b = $('#outbox-banner');
  if (!navigator.onLine) {
    b.hidden = false;
    b.textContent = n ? t('banner_offline', { n }) : t('banner_offline0');
  } else {
    b.hidden = !n;
    b.textContent = t('banner_uploading', { n });
  }
}
let flushing = false;
async function flushOutbox() {
  if (flushing || !me || !navigator.onLine) return updateOutboxBanner();
  const list = getOutbox();
  if (!list.length) return updateOutboxBanner();
  flushing = true;
  const done = new Set();
  for (const item of list) {
    const table = item.type === 'attendance' ? 'attendance' : 'work_logs';
    const { error } = await sb.from(table).insert(item.payload);
    if (!error || error.code === '23505') { done.add(item.qid); continue; }
    if (!navigator.onLine) break;
    done.add(item.qid); // rejected by the server (for example, the day has closed)
    toast(t('offlineFail', { what: t(item.type === 'attendance' ? 'what_att' : 'what_entry'), err: friendly(error) }), true);
  }
  setOutbox(getOutbox().filter((i) => !done.has(i.qid)));
  flushing = false;
}

/* ---------------------------- file storage (OneDrive or Supabase) ---------------------------- */
// Photos and voice notes go to OneDrive by default (config STORAGE = 'onedrive').
const STORAGE = cfg.STORAGE || 'supabase';
const KIND = { 'work-photos': 'photos', 'work-audio': 'audio' };
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

async function fnCall(name, body) {
  const { data: { session } } = await sb.auth.getSession();
  const res = await fetch(`/.netlify/functions/${name}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session.access_token}` },
    body: JSON.stringify(body),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || t('genericErr'));
  return json;
}

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(',')[1]);
    r.onerror = () => reject(new Error(t('genericErr')));
    r.readAsDataURL(blob);
  });
}

// Saves a file. Throws on failure.
async function storageUpload(bucket, path, blob, contentType) {
  if (STORAGE === 'supabase') {
    const { error } = await sb.storage.from(bucket).upload(path, blob, { contentType, upsert: false });
    if (error) throw error;
    return null;
  }
  if (blob.size > MAX_UPLOAD_BYTES) throw new Error(t('fileTooBig'));
  await fnCall('storage', { action: 'upload', key: `${KIND[bucket]}/${path}`, contentType, data: await blobToBase64(blob) });
  return null;
}

async function storageRemove(bucket, path) {
  if (STORAGE === 'supabase') return sb.storage.from(bucket).remove([path]);
  return fnCall('storage', { action: 'delete', key: `${KIND[bucket]}/${path}` });
}

// Returns { path: viewable-url } for the paths the user is allowed to see.
async function storageUrls(bucket, paths) {
  if (STORAGE === 'supabase') return signedUrls(bucket, paths);
  const clean = [...new Set(paths.filter(Boolean))];
  const out = {};
  for (let i = 0; i < clean.length; i += 100) {
    const group = clean.slice(i, i + 100);
    const { urls } = await fnCall('storage', { action: 'links', items: group.map((p) => ({ kind: KIND[bucket], path: p })) });
    group.forEach((p) => { const u = urls[`${KIND[bucket]}/${p}`]; if (u) out[p] = u; });
  }
  return out;
}

/* ---------------------------- sign-in & startup ---------------------------- */
async function init() {
  buildLanguageSwitcher();
  applyStaticTexts();
  window.addEventListener('hashchange', route);
  window.addEventListener('online', () => { updateOutboxBanner(); flushOutbox(); });
  $('#logout').onclick = async () => {
    await sb.auth.signOut();
    localStorage.removeItem('fwr_me');
    me = null;
    location.hash = '';
    renderLogin();
  };
  const { data: { session } } = await sb.auth.getSession();
  if (!session) return renderLogin();
  await loadProfile(session);
}

async function loadProfile(session) {
  const cached = JSON.parse(localStorage.getItem('fwr_me') || 'null');
  const { data, error } = await sb.from('profiles').select('*').eq('id', session.user.id).maybeSingle();
  if (error) {
    if (cached && cached.id === session.user.id) me = cached; // offline: use the saved profile
    else { console.error('Profile load failed:', error); return renderLogin(t('noConnect') + ' [' + (error.message || error.code || 'unknown') + ']'); }
  } else if (!data) {
    await sb.auth.signOut();
    return renderLogin(t('notSetUp'));
  } else if (!data.active) {
    await sb.auth.signOut();
    return renderLogin(t('inactive'));
  } else {
    me = data;
    localStorage.setItem('fwr_me', JSON.stringify(data));
  }
  markAttendance();   // on each sign-in or app open; saved once per day
  flushOutbox();
  if (!location.hash.startsWith('#/')) location.hash = '#/home'; // triggers route()
  else route();
}

function renderLogin(message = '') {
  me = null;
  $('#who').textContent = '';
  $('#logout').hidden = true;
  $('#nav').innerHTML = '';
  applyStaticTexts();
  app.innerHTML = `
    <section class="card narrow">
      <h2>${t('signIn')}</h2>
      ${message ? `<p class="error">${esc(message)}</p>` : ''}
      <form id="login-form">
        <label>${t('email')} <input id="l-user" type="email" autocomplete="email" autocapitalize="none" required></label>
        <label>${t('password')} <input id="l-pass" type="password" autocomplete="current-password" required></label>
        <button class="primary big" style="width:100%;margin-top:10px">${t('signIn')}</button>
      </form>
      <p class="hint">${t('forgotHint')}</p>
    </section>`;
  $('#login-form').onsubmit = async (e) => {
    e.preventDefault();
    const { data, error } = await sb.auth.signInWithPassword({
      email: $('#l-user').value.trim().toLowerCase(),
      password: $('#l-pass').value,
    });
    if (error) return toast(t('wrongLogin'), true);
    await loadProfile(data.session);
  };
}

async function markAttendance() {
  const key = `fwr_att_${me.id}_${todayIST()}`;
  if (localStorage.getItem(key)) return;
  let loc = {};
  try {
    const p = await new Promise((res, rej) => navigator.geolocation.getCurrentPosition(res, rej, { timeout: 8000, maximumAge: 600000 }));
    loc = { lat: p.coords.latitude, lng: p.coords.longitude };
  } catch { /* location is optional */ }
  const payload = { user_id: me.id, att_date: todayIST(), ...loc };
  if (!navigator.onLine) { queue({ type: 'attendance', payload }); localStorage.setItem(key, '1'); return; }
  const { error } = await sb.from('attendance').insert(payload);
  if (!error || error.code === '23505') localStorage.setItem(key, '1');
  else console.warn('Attendance not saved:', error.message);
}

/* ---------------------------- routing & shell ---------------------------- */
function pagesFor(role) {
  const list = ['home', 'reports'];
  if (['supervisor', 'main_supervisor', 'admin'].includes(role)) list.push('team', 'notify');
  if (role === 'admin' || role === 'main_supervisor') list.push('users');
  return list;
}
function route() {
  if (!me) return renderLogin();
  applyStaticTexts();
  const requested = location.hash.replace('#/', '') || 'home';
  const page = pagesFor(me.role).includes(requested) ? requested : 'home';
  $('#who').textContent = `${me.full_name} · ${roleLabel(me.role)}`;
  $('#logout').hidden = false;
  $('#nav').innerHTML = pagesFor(me.role)
    .map((p) => `<a href="#/${p}" class="${p === page ? 'active' : ''}">${t('nav_' + p)}</a>`).join('');
  updateOutboxBanner();
  ({ home: renderHome, reports: renderReports, team: renderTeam, notify: renderNotify, users: renderUsers })[page]();
}

/* ====================================================================
   TODAY — worker's daily log
   ==================================================================== */
async function renderHome() {
  const canEdit = editable();
  app.innerHTML = `
    <h2>${t('todayTitle', { date: fmtDate(todayIST()) })}</h2>
    <p class="hint">${t('editHint')}</p>
    <section id="attendance-status" class="card status-card"></section>
    ${canEdit ? '<p id="closing" class="closing"></p>' : ''}
    <section id="inbox" class="card" hidden></section>
    ${canEdit ? `
    <section class="card">
      <h3 id="form-title">${t('newEntry')}</h3>
      <form id="entry-form">
        <label>${t('voiceLangHint')}
          <select id="entry-lang">
            ${Object.entries(ENTRY_LANGS).map(([k, v]) => `<option value="${k}" ${k === uiLang ? 'selected' : ''}>${v}</option>`).join('')}
          </select>
        </label>
        <label>${t('workDone')}
          <textarea id="entry-text" rows="5" placeholder="${esc(t('workPlaceholder'))}"></textarea>
        </label>
        <div id="audio-preview"></div>
        <div class="row wrap">
          <button type="button" id="voice-btn" class="big">${t('startVoice')}</button>
          <button class="primary big" id="save-btn">${t('saveEntry')}</button>
          <button type="button" id="cancel-edit" hidden>${t('cancelEdit')}</button>
        </div>
      </form>
    </section>
    <section class="card">
      <h3>${t('photosToday')}</h3>
      <div class="row wrap">
        <label class="btn big">${t('takePhoto')}<input type="file" accept="image/*" capture="environment" id="cam" hidden></label>
        <label class="btn big">${t('uploadGallery')}<input type="file" accept="image/*" id="gallery" hidden></label>
      </div>
      <p class="hint">${t('photoLimitHint', { n: cfg.MAX_PHOTOS_PER_DAY })}</p>
      <div id="photos" class="thumbs"></div>
    </section>` : `<p class="card error">${t('closedToday')}</p>`}
    <section class="card"><h3>${t('todayEntries')}</h3><div id="entries"><p class="hint loading">${t('loading')}</p></div></section>`;

  if (canEdit) bindEntryForm();
  startCountdown();
  await Promise.all([loadAttendanceStatus(), loadInbox(), loadToday()]);
}

let countdownTimer = null;
// Shows "Entries close in 2h 15m" on the Today screen; updates every 30 seconds.
function startCountdown() {
  clearInterval(countdownTimer);
  updateCountdown();
  countdownTimer = setInterval(updateCountdown, 30000);
}
function updateCountdown() {
  const el = $('#closing');
  if (!el) return clearInterval(countdownTimer);
  const left = LOCK_MINUTE - minutesIST();
  if (left <= 0) { el.textContent = t('closedNow'); el.classList.add('urgent'); return; }
  const h = Math.floor(left / 60), m = left % 60;
  el.textContent = t('closesIn', { time: h ? `${h}h ${m}m` : `${m}m` });
  el.classList.toggle('urgent', left <= 60);
}

// Gives each cell its column name, so tables read as cards on phones.
function labelTables(root) {
  root.querySelectorAll('table.list').forEach((tb) => {
    const heads = [...tb.querySelectorAll('thead th')].map((th) => th.textContent.trim());
    tb.querySelectorAll('tbody tr').forEach((tr) => {
      [...tr.children].forEach((td, i) => { td.dataset.label = heads[i] || ''; });
    });
  });
}

async function loadAttendanceStatus() {
  const { data } = await sb.from('attendance').select('first_login_at')
    .eq('user_id', me.id).eq('att_date', todayIST()).maybeSingle();
  $('#attendance-status').innerHTML = data
    ? t('attMarked', { time: fmtTime(data.first_login_at) })
    : t('attNot');
}

async function loadInbox() {
  const { data } = await sb.from('notifications')
    .select('id, message, created_at, read_at, sender:profiles!sender_id(full_name)')
    .eq('recipient_id', me.id).order('created_at', { ascending: false }).limit(10);
  const box = $('#inbox');
  if (!data || !data.length) { box.hidden = true; return; }
  const unread = data.filter((n) => !n.read_at).length;
  box.hidden = false;
  box.innerHTML = `<h3>${t('messages')} ${unread ? `<span class="badge warn">${t('newCount', { n: unread })}</span>` : ''}</h3>` +
    data.map((n) => `
      <div class="msg ${n.read_at ? '' : 'unread'}">
        <div class="meta">${esc(n.sender?.full_name || t('supervisorDefault'))} · ${fmtDateTime(n.created_at)}</div>
        <div class="msg-body">${esc(n.message)}</div>
        ${n.read_at ? '' : `<button class="small" data-read="${n.id}">${t('markRead')}</button>`}
      </div>`).join('');
  box.onclick = async (e) => {
    const b = e.target.closest('[data-read]');
    if (!b) return;
    await sb.from('notifications').update({ read_at: new Date().toISOString() }).eq('id', b.dataset.read);
    loadInbox();
  };
}

async function loadToday() {
  const d = todayIST();
  const canEdit = editable();
  const [{ data: logs, error }, { data: photos }] = await Promise.all([
    sb.from('work_logs').select('*').eq('user_id', me.id).eq('log_date', d).order('created_at'),
    sb.from('photos').select('*').eq('user_id', me.id).eq('log_date', d).order('captured_at'),
  ]);
  if (error) return toast(t('loadErr', { err: friendly(error) }), true);
  state.todayLogs = logs || [];

  if (canEdit) {
    const urls = await storageUrls('work-photos', (photos || []).map((p) => p.storage_path));
    $('#photos').innerHTML = (photos || []).map((p) => `
      <figure>
        <img src="${urls[p.storage_path] || ''}" alt="">
        <figcaption>${fmtTime(p.captured_at)} · ${p.source === 'camera' ? t('camera') : t('gallery')}${p.flagged ? ' · ⚠ ' + t('notToday') : ''}</figcaption>
        <button class="small danger" data-del-photo="${p.id}" data-path="${esc(p.storage_path)}">${t('delete')}</button>
      </figure>`).join('') || `<p class="hint">${t('noPhotosToday')}</p>`;
    $('#photos').onclick = async (e) => {
      const b = e.target.closest('[data-del-photo]');
      if (!b || !confirm(t('deletePhotoConfirm'))) return;
      await storageRemove('work-photos', b.dataset.path);
      await sb.from('photos').delete().eq('id', b.dataset.delPhoto);
      loadToday();
    };
  }

  const audio = await storageUrls('work-audio', state.todayLogs.map((l) => l.audio_path));
  $('#entries').innerHTML = state.todayLogs.length
    ? state.todayLogs.map((l) => entryCard(l, audio, canEdit ? `<button class="small" data-edit="${l.id}">${t('edit')}</button>` : '')).join('')
    : `<p class="hint">${t('noEntriesToday')}</p>`;
  $('#entries').onclick = (e) => {
    const b = e.target.closest('[data-edit]');
    if (b) startEdit(b.dataset.edit);
  };
}

/* ---------- entry form ---------- */
function bindEntryForm() {
  $('#entry-form').onsubmit = saveEntry;
  $('#voice-btn').onclick = toggleVoice;
  $('#cancel-edit').onclick = resetForm;
  $('#cam').onchange = (e) => { const f = e.target.files[0]; e.target.value = ''; if (f) handlePhoto(f, true); };
  $('#gallery').onchange = (e) => { const f = e.target.files[0]; e.target.value = ''; if (f) handlePhoto(f, false); };
}

function startEdit(id) {
  const l = state.todayLogs.find((x) => x.id === id);
  if (!l) return;
  state.editing = l;
  state.pendingAudio = null;
  $('#entry-text').value = l.body;
  $('#entry-lang').value = l.language;
  $('#form-title').textContent = t('editEntry');
  $('#cancel-edit').hidden = false;
  $('#audio-preview').innerHTML = l.audio_path ? `<p class="hint">${t('voiceKept')}</p>` : '';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetForm() {
  stopVoice();
  state.editing = null;
  state.pendingAudio = null;
  const text = $('#entry-text');
  if (text) text.value = '';
  const ttl = $('#form-title');
  if (ttl) ttl.textContent = t('newEntry');
  const cancel = $('#cancel-edit');
  if (cancel) cancel.hidden = true;
  const prev = $('#audio-preview');
  if (prev) prev.innerHTML = '';
}

async function saveEntry(e) {
  e.preventDefault();
  if (!editable()) return toast(t('closedChanges'), true);
  if (state.recorder) return toast(t('stopFirst'), true);
  const body = $('#entry-text').value.trim();
  if (!body && !state.pendingAudio) return toast(t('writeFirst'), true);

  $('#save-btn').disabled = true;
  try {
    let audio_path = state.editing?.audio_path || null;
    if (state.pendingAudio) {
      if (!navigator.onLine) throw new Error(t('voiceNeedsNet'));
      audio_path = await uploadAudio(state.pendingAudio);
    }
    const payload = { body, language: $('#entry-lang').value, audio_path, input_method: audio_path ? 'voice' : 'typed' };

    if (state.editing) {
      const { error } = await sb.from('work_logs').update(payload).eq('id', state.editing.id);
      if (error) throw error;
      toast(t('entryUpdated'));
    } else if (navigator.onLine) {
      const { error } = await sb.from('work_logs').insert({ ...payload, user_id: me.id });
      if (error) throw error;
      toast(t('entrySaved'));
    } else {
      queue({ type: 'entry', payload: { ...payload, user_id: me.id, log_date: todayIST() } });
      toast(t('savedOffline'));
    }
    resetForm();
    await loadToday();
  } catch (err) {
    toast(friendly(err), true);
  } finally {
    const btn = $('#save-btn');
    if (btn) btn.disabled = false;
  }
}

/* ---------- voice: records the audio AND converts speech to text ---------- */
// Live text uses the browser's built-in speech recognition (free, no key).
async function toggleVoice() {
  if (state.recorder) return stopVoice();
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch {
    return toast(t('micDenied'), true);
  }
  const mime = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'].find((x) => window.MediaRecorder && MediaRecorder.isTypeSupported(x)) || '';
  const rec = new MediaRecorder(stream, mime ? { mimeType: mime } : {});
  state.chunks = [];
  rec.ondataavailable = (ev) => { if (ev.data.size) state.chunks.push(ev.data); };
  rec.onstop = () => {
    stream.getTracks().forEach((tr) => tr.stop());
    state.pendingAudio = new Blob(state.chunks, { type: rec.mimeType || mime || 'audio/webm' });
    showAudioPreview();
  };
  rec.start();
  state.recorder = rec;

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SR) {
    const r = new SR();
    r.lang = SPEECH_LANG[$('#entry-lang').value] || 'en-IN';
    r.continuous = true;
    r.interimResults = false;
    r.onresult = (ev) => {
      let txt = '';
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        if (ev.results[i].isFinal) txt += ev.results[i][0].transcript + ' ';
      }
      $('#entry-text').value = ($('#entry-text').value + ' ' + txt).replace(/\s+/g, ' ').trimStart();
    };
    r.onerror = (ev) => toast(t('speechErr', { err: ev.error }), true);
    r.start();
    state.recognizer = r;
  } else {
    toast(t('liveNoSupport'), true);
  }
  $('#voice-btn').textContent = t('stopRecording');
}

function stopVoice() {
  try { state.recognizer?.stop(); } catch { /* already stopped */ }
  try { state.recorder?.stop(); } catch { /* already stopped */ }
  state.recognizer = null;
  state.recorder = null;
  const b = $('#voice-btn');
  if (b) b.textContent = t('startVoice');
}

function showAudioPreview() {
  const box = $('#audio-preview');
  if (!box) return;
  box.innerHTML = state.pendingAudio
    ? `<div class="row"><audio controls src="${URL.createObjectURL(state.pendingAudio)}"></audio>
         <button type="button" id="discard-audio" class="small">${t('discardVoice')}</button></div>`
    : '';
  const d = $('#discard-audio');
  if (d) d.onclick = () => { state.pendingAudio = null; showAudioPreview(); };
}

async function uploadAudio(blob) {
  const ext = blob.type.includes('mp4') ? 'm4a' : 'webm';
  const path = `${me.id}/${todayIST()}/${crypto.randomUUID()}.${ext}`;
  const error = await storageUpload('work-audio', path, blob, blob.type);
  if (error) throw error;
  return path;
}

/* ---------- photos ---------- */
// Stamps name, village, date and time onto the image in the browser.
function stampPhoto(file, fromCamera) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 1024 / img.width);
      const w = Math.round(img.width * scale);
      const h = Math.round(img.height * scale);
      const c = document.createElement('canvas');
      c.width = w; c.height = h;
      const ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);
      const barH = Math.max(56, Math.round(h * 0.1));
      const fs = Math.round(barH * 0.28);
      ctx.fillStyle = 'rgba(0,0,0,0.65)';
      ctx.fillRect(0, h - barH, w, barH);
      ctx.fillStyle = '#fff';
      ctx.font = `600 ${fs}px sans-serif`;
      ctx.fillText(`${me.full_name}${me.village ? ' · ' + me.village : ''}`, 12, h - barH + fs + 6);
      const stamp = new Date().toLocaleString(LOCALE[uiLang], { timeZone: 'Asia/Kolkata' });
      ctx.fillText(`${stamp} IST · ${fromCamera ? t('camera') : t('gallery')}`, 12, h - barH + fs * 2 + 12);
      URL.revokeObjectURL(url);
      c.toBlob((b) => (b ? resolve(b) : reject(new Error(t('genericErr')))), 'image/jpeg', 0.6);
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error(t('genericErr'))); };
    img.src = url;
  });
}

async function handlePhoto(file, fromCamera) {
  if (!editable()) return toast(t('closedPhotos'), true);
  if (!navigator.onLine) return toast(t('photosNeedNet'), true);
  const d = todayIST();
  const { count } = await sb.from('photos').select('id', { count: 'exact', head: true }).eq('user_id', me.id).eq('log_date', d);
  if ((count || 0) >= cfg.MAX_PHOTOS_PER_DAY) return toast(t('photoLimit', { n: cfg.MAX_PHOTOS_PER_DAY }), true);

  toast(t('savingPhoto'));
  try {
    const blob = await stampPhoto(file, fromCamera);
    const path = `${me.id}/${d}/${crypto.randomUUID()}.jpg`;
    const upErr = await storageUpload('work-photos', path, blob, 'image/jpeg');
    if (upErr) throw upErr;
    const flagged = !fromCamera && dateIST(new Date(file.lastModified)) !== d;
    const { error } = await sb.from('photos').insert({
      user_id: me.id, log_date: d, storage_path: path, source: fromCamera ? 'camera' : 'upload', flagged,
    });
    if (error) throw error;
    toast(t('photoSaved'));
    loadToday();
  } catch (err) {
    toast(friendly(err), true);
  }
}

/* ====================================================================
   MONTHLY REPORT — printable; "Save as PDF" in the print dialog
   ==================================================================== */
async function renderReports() {
  const canPick = me.role !== 'worker';
  let people = [me];
  if (canPick) {
    const { data } = await sb.from('profiles').select('id, full_name, role, village').eq('active', true).order('full_name');
    people = [me, ...(data || []).filter((p) => p.id !== me.id)];
  }
  app.innerHTML = `
    <h2>${t('nav_reports')}</h2>
    <div class="card no-print">
      <div class="row wrap">
        <label style="flex:1;min-width:200px">${t('person')}
          <select id="r-person">
            ${people.map((p) => `<option value="${p.id}">${esc(p.full_name)}${p.id === me.id ? ' ' + t('me') : ''}</option>`).join('')}
          </select>
        </label>
        <label>${t('month')} <input type="month" id="r-month" value="${todayIST().slice(0, 7)}"></label>
      </div>
      <div class="row wrap">
        <button class="primary big" id="r-go">${t('showReport')}</button>
        <button class="big" id="r-print">${t('savePdf')}</button>
      </div>
      <p class="hint">${t('pdfHint')}</p>
    </div>
    <div id="report-sheet" class="sheet"></div>`;
  $('#r-go').onclick = () => generateReport($('#r-person').value, $('#r-month').value);
  $('#r-print').onclick = () => {
    const name = $('#r-person').selectedOptions[0].textContent.split(' (')[0];
    const prev = document.title;
    document.title = `${name} - ${$('#r-month').value}`;
    window.print();
    setTimeout(() => (document.title = prev), 500);
  };
  generateReport(me.id, todayIST().slice(0, 7));
}

async function generateReport(userId, month) {
  const sheet = $('#report-sheet');
  sheet.innerHTML = `<p class="hint">${t('preparing')}</p>`;
  const [y, m] = month.split('-').map(Number);
  const first = `${month}-01`;
  const last = `${month}-${String(new Date(y, m, 0).getDate()).padStart(2, '0')}`;

  const [{ data: person }, { data: logs }, { data: att }, { data: photos }] = await Promise.all([
    sb.from('profiles').select('full_name, village, role').eq('id', userId).single(),
    sb.from('work_logs').select('*').eq('user_id', userId).gte('log_date', first).lte('log_date', last).order('log_date').order('created_at'),
    sb.from('attendance').select('att_date').eq('user_id', userId).gte('att_date', first).lte('att_date', last),
    sb.from('photos').select('*').eq('user_id', userId).gte('log_date', first).lte('log_date', last).order('captured_at'),
  ]);
  if (!person) return (sheet.innerHTML = `<p class="error">${t('couldNotLoadPerson')}</p>`);

  const photoUrls = await storageUrls('work-photos', (photos || []).map((p) => p.storage_path));
  const audioUrls = await storageUrls('work-audio', (logs || []).map((l) => l.audio_path));
  const days = {};
  (logs || []).forEach((l) => ((days[l.log_date] ||= { entries: [], photos: [] }).entries.push(l)));
  (photos || []).forEach((p) => ((days[p.log_date] ||= { entries: [], photos: [] }).photos.push(p)));
  const attDates = new Set((att || []).map((a) => a.att_date));
  const monthLabel = new Date(y, m - 1, 1).toLocaleString(LOCALE[uiLang], { month: 'long' });

  sheet.innerHTML = `
    <div class="report">
      <h1>${t('reportTitle')}</h1>
      <table class="info">
        <tr><th>${t('name')}</th><td>${esc(person.full_name)}</td><th>${t('month')}</th><td>${monthLabel}</td></tr>
        <tr><th>${t('village')}</th><td>${esc(person.village || '-')}</td><th>${t('year')}</th><td>${y}</td></tr>
      </table>
      <p><strong>${t('daysPresent')}:</strong> ${attDates.size} ·
         <strong>${t('daysActivity')}:</strong> ${Object.keys(days).length} ·
         <strong>${t('entriesCount')}:</strong> ${(logs || []).length} ·
         <strong>${t('photosCount')}:</strong> ${(photos || []).length}</p>
      ${Object.keys(days).sort().map((k) => `
        <section class="day">
          <h3>${fmtDate(k)} ${attDates.has(k) ? '' : `<span class="badge warn">${t('noLoginDay')}</span>`}</h3>
          ${days[k].entries.map((e) => `
            <div class="entry">
              <div class="meta">${fmtTime(e.created_at)} · ${ENTRY_LANGS[e.language] || ''} · ${e.input_method === 'voice' ? t('voiceText') : t('typed')}</div>
              <p class="body">${esc(e.body)}</p>
              ${e.audio_path ? `<p class="meta">${t('voiceNoteReport')}</p>
                 ${audioUrls[e.audio_path] ? `<audio class="no-print" controls src="${audioUrls[e.audio_path]}"></audio>` : ''}` : ''}
              <div class="status">${statusBadges(e)}</div>
            </div>`).join('')}
          ${days[k].photos.length ? `<div class="photos">${days[k].photos.map((p) => `
            <figure>
              <img src="${photoUrls[p.storage_path] || ''}" alt="">
              <figcaption>${fmtDateTime(p.captured_at)} · ${p.source === 'camera' ? t('camera') : t('gallery')}${p.flagged ? ' · ' + t('flagged') : ''}</figcaption>
            </figure>`).join('')}</div>` : ''}
        </section>`).join('') || `<p class="hint">${t('noActivity')}</p>`}
      <footer>
        <span>${t('workerSig')}</span>
        <span>${t('supSig')}</span>
      </footer>
    </div>`;
}

/* ====================================================================
   TEAM — supervisors (daily view, review, approve, Excel export)
   ==================================================================== */
async function renderTeam() {
  const d = todayIST();
  app.innerHTML = `
    <h2>${t('teamTitle')}</h2>
    <div class="card row wrap">
      <label>${t('dateLbl')} <input type="date" id="t-date" value="${d}" max="${d}"></label>
      <button id="t-show">${t('show')}</button>
    </div>
    <div class="card row wrap">
      <label>${t('monthForExcel')} <input type="month" id="t-month" value="${d.slice(0, 7)}"></label>
      <button class="primary" id="t-excel">${t('downloadExcel')}</button>
    </div>
    <section id="t-summary" class="card"><p class="hint loading">${t('loading')}</p></section>
    <section id="t-entries"></section>`;
  $('#t-show').onclick = () => loadTeamDay($('#t-date').value);
  $('#t-excel').onclick = () => exportExcel($('#t-month').value);
  $('#t-entries').onclick = async (e) => {
    const b = e.target.closest('button[data-act]');
    if (!b) return;
    const id = b.dataset.id;
    let patch;
    if (b.dataset.act === 'review') patch = { review_status: b.dataset.val };
    if (b.dataset.act === 'approve') patch = { approval_status: 'approved' };
    if (b.dataset.act === 'changes') {
      const c = prompt(t('changePrompt'));
      if (!c) return;
      patch = { approval_status: 'changes_requested', review_comment: c };
    }
    const { error } = await sb.from('work_logs').update(patch).eq('id', id);
    if (error) return toast(friendly(error), true);
    toast(t('saved'));
    loadTeamDay($('#t-date').value);
  };
  loadTeamDay(d);
}

async function loadTeamDay(date) {
  const [{ data: workers }, { data: att }, { data: logs }, { data: photos }] = await Promise.all([
    sb.from('profiles').select('id, full_name, village').eq('role', 'worker').eq('active', true).order('full_name'),
    sb.from('attendance').select('user_id, first_login_at').eq('att_date', date),
    sb.from('work_logs').select('*').eq('log_date', date).order('created_at'),
    sb.from('photos').select('user_id').eq('log_date', date),
  ]);
  const ws = workers || [];
  const attMap = Object.fromEntries((att || []).map((a) => [a.user_id, a]));
  const logsBy = groupBy(logs || [], 'user_id');
  const photoCount = countBy(photos || [], 'user_id');
  const present = ws.filter((w) => attMap[w.id]).length;

  $('#t-summary').innerHTML = `
    <h3>${fmtDate(date)} · ${t('workersCount', { n: ws.length })}</h3>
    <p>${t('presentLbl')}: <strong>${present}</strong> · ${t('absentLbl')}: <strong>${ws.length - present}</strong> ·
       ${t('entriesLbl')}: <strong>${(logs || []).length}</strong> · ${t('photosLbl')}: <strong>${(photos || []).length}</strong></p>
    <div class="tablewrap"><table class="list">
      <thead><tr><th>${t('name')}</th><th>${t('village')}</th><th>${t('loginLbl')}</th><th>${t('entriesLbl')}</th><th>${t('photosLbl')}</th></tr></thead>
      <tbody>${ws.map((w) => `
        <tr><td>${esc(w.full_name)}</td><td>${esc(w.village || '-')}</td>
        <td>${attMap[w.id] ? fmtTime(attMap[w.id].first_login_at) : `<span class="badge warn">${t('absentBadge')}</span>`}</td>
        <td>${(logsBy[w.id] || []).length}</td><td>${photoCount[w.id] || 0}</td></tr>`).join('')}
      </tbody></table></div>`;

  labelTables($('#t-summary'));
  const audio = await storageUrls('work-audio', (logs || []).map((l) => l.audio_path));
  const nameOf = Object.fromEntries(ws.map((w) => [w.id, w.full_name]));
  $('#t-entries').innerHTML = (logs || []).length
    ? (logs || []).map((l) => entryCard(l, audio, `
        <button class="small" data-act="review" data-id="${l.id}" data-val="${l.review_status === 'reviewed' ? 'pending' : 'reviewed'}">
          ${l.review_status === 'reviewed' ? t('unmarkReviewed') : t('markReviewed')}</button>
        <button class="small" data-act="approve" data-id="${l.id}">${t('approve')}</button>
        <button class="small" data-act="changes" data-id="${l.id}">${t('requestChanges')}</button>`, nameOf[l.user_id] || t('role_worker'))).join('')
    : `<p class="card hint">${t('noEntriesDay')}</p>`;
}

async function exportExcel(month) {
  if (!month) return toast(t('chooseMonth'), true);
  const [y, m] = month.split('-').map(Number);
  const first = `${month}-01`;
  const last = `${month}-${String(new Date(y, m, 0).getDate()).padStart(2, '0')}`;
  const [{ data: logs, error: e1 }, { data: att, error: e2 }] = await Promise.all([
    sb.from('work_logs').select('log_date, body, language, input_method, review_status, approval_status, review_comment, profiles(full_name, village)')
      .gte('log_date', first).lte('log_date', last).order('log_date'),
    sb.from('attendance').select('att_date, first_login_at, profiles(full_name, village)')
      .gte('att_date', first).lte('att_date', last).order('att_date'),
  ]);
  if (e1 || e2) return toast(t('couldNotExport', { err: friendly(e1 || e2) }), true);

  // Excel column titles stay in English so the data imports cleanly anywhere.
  const wb = XLSX.utils.book_new();
  const logRows = (logs || []).map((r) => ({
    Date: r.log_date,
    Name: r.profiles?.full_name || '',
    Village: r.profiles?.village || '',
    Language: ENTRY_LANGS[r.language] || '',
    Method: r.input_method,
    'Work done': r.body,
    Reviewed: r.review_status,
    Approval: r.approval_status,
    Comment: r.review_comment || '',
  }));
  const attRows = (att || []).map((r) => ({
    Date: r.att_date,
    Name: r.profiles?.full_name || '',
    Village: r.profiles?.village || '',
    'First login (IST)': fmtTime(r.first_login_at),
  }));
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(logRows), 'Work log');
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(attRows), 'Attendance');
  XLSX.writeFile(wb, `work-log-${month}.xlsx`);
  toast(t('excelDone'));
}

/* ====================================================================
   NOTIFY — supervisors send messages to all or some people
   ==================================================================== */
async function renderNotify() {
  const { data: people } = await sb.from('profiles').select('id, full_name, village, role').eq('active', true).order('full_name');
  const recips = (people || []).filter((p) => p.id !== me.id);
  app.innerHTML = `
    <h2>${t('sendTitle')}</h2>
    <section class="card">
      <div class="row wrap">
        <button type="button" id="n-all">${t('selectAll')}</button>
        <button type="button" id="n-none">${t('clear')}</button>
        <span class="hint" id="n-count">${t('nSelected', { n: 0 })}</span>
      </div>
      <div class="recips">${recips.map((p) => `
        <label class="check"><input type="checkbox" class="n-box" value="${p.id}">
          ${esc(p.full_name)} <small>${esc(p.village || '')} · ${roleLabel(p.role)}</small></label>`).join('') || `<p class="hint">${t('noPeople')}</p>`}
      </div>
      <label>${t('msgLabel')}
        <textarea id="n-msg" rows="4" placeholder="${esc(t('msgPlaceholder'))}"></textarea>
      </label>
      <button class="primary big" id="n-send">${t('send')}</button>
    </section>
    <section class="card"><h3>${t('recentSent')}</h3><div id="n-history"></div></section>`;

  const boxes = () => [...document.querySelectorAll('.n-box')];
  const updateCount = () => ($('#n-count').textContent = t('nSelected', { n: boxes().filter((b) => b.checked).length }));
  boxes().forEach((b) => (b.onchange = updateCount));
  $('#n-all').onclick = () => { boxes().forEach((b) => (b.checked = true)); updateCount(); };
  $('#n-none').onclick = () => { boxes().forEach((b) => (b.checked = false)); updateCount(); };
  $('#n-send').onclick = async () => {
    const ids = boxes().filter((b) => b.checked).map((b) => b.value);
    const msg = $('#n-msg').value.trim();
    if (!ids.length) return toast(t('selectOne'), true);
    if (!msg) return toast(t('writeMsgFirst'), true);
    const batch_id = crypto.randomUUID();
    const { error } = await sb.from('notifications').insert(ids.map((id) => ({ batch_id, sender_id: me.id, recipient_id: id, message: msg })));
    if (error) return toast(friendly(error), true);
    toast(t('sentTo', { n: ids.length }));
    renderNotify();
  };
  loadNotifyHistory();
}

async function loadNotifyHistory() {
  const { data } = await sb.from('notifications').select('batch_id, message, created_at, read_at')
    .eq('sender_id', me.id).order('created_at', { ascending: false }).limit(500);
  const batches = {};
  (data || []).forEach((n) => {
    const b = (batches[n.batch_id] ||= { message: n.message, at: n.created_at, total: 0, read: 0 });
    b.total++;
    if (n.read_at) b.read++;
  });
  $('#n-history').innerHTML = Object.values(batches).slice(0, 20).map((b) => `
    <div class="msg">
      <div class="meta">${t('sentMeta', { when: fmtDateTime(b.at), n: b.total, r: b.read })}</div>
      <div class="msg-body">${esc(b.message)}</div>
    </div>`).join('') || `<p class="hint">${t('nothingSent')}</p>`;
}

/* ====================================================================
   USERS — admin only. Creates accounts through the Netlify admin function.
   ==================================================================== */
async function adminCall(payload) {
  const { data: { session } } = await sb.auth.getSession();
  const res = await fetch('/.netlify/functions/admin-users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session.access_token}` },
    body: JSON.stringify(payload),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || t('genericErr'));
  return json;
}

let allProfiles = [];

async function renderUsers() {
  const { data: people } = await sb.from('profiles').select('*').order('full_name');
  allProfiles = people || [];
  const leaders = allProfiles.filter((p) => p.role !== 'worker' && p.active);
  app.innerHTML = `
    <h2>${t('usersTitle')}</h2>
    <section class="card">
      <h3>${t('addUser')}</h3>
      <form id="u-form" class="grid">
        <label>${t('fullNameReq')}<input id="u-name" required></label>
        <label>${t('emailReq')}<input id="u-email" type="email" required autocapitalize="none"></label>
        <label>${t('phoneReq')}<input id="u-phone" type="tel" inputmode="numeric" required></label>
        <label>${t('passwordMin')}<input id="u-pass" type="text" minlength="8" required></label>
        <label>${t('roleLbl')}
          <select id="u-role">${ROLES.filter((r) => me.role === 'admin' || r !== 'admin').map((r) => `<option value="${r}">${roleLabel(r)}</option>`).join('')}</select>
        </label>
        <label>${t('reportsTo')}
          <select id="u-boss"><option value="">${t('noneOpt')}</option>
            ${leaders.map((p) => `<option value="${p.id}">${esc(p.full_name)} (${roleLabel(p.role)})</option>`).join('')}
          </select>
        </label>
        <label>${t('villageLbl')}<input id="u-village"></label>
        <button class="primary big">${t('createUser')}</button>
      </form>
      <p class="hint">${t('orderHint')}</p>
    </section>

    <section class="card">
      <h3>${t('bulkTitle')}</h3>
      <p class="hint">${t('bulkHint')}</p>
      <div class="row wrap">
        <button id="u-template">${t('downloadTemplate')}</button>
        <label class="btn">${t('chooseCsv')}<input type="file" id="u-csv" accept=".csv,text/csv" hidden></label>
      </div>
      <div id="u-preview"></div>
    </section>

    <section class="card">
      <h3>${t('allUsers', { n: allProfiles.length })}</h3>
      <div class="tablewrap"><table class="list">
        <thead><tr><th>${t('name')}</th><th>${t('email')}</th><th>${t('phoneReq').replace(' *', '')}</th><th>${t('roleLbl')}</th>
          <th>${t('reportsTo')}</th><th>${t('villageLbl')}</th><th>${t('colActive')}</th><th></th></tr></thead>
        <tbody>${allProfiles.map((p) => {
          const boss = allProfiles.find((x) => x.id === p.supervisor_id);
          return `<tr><td>${esc(p.full_name)}</td><td>${esc(p.email)}</td><td>${esc(p.phone)}</td><td>${roleLabel(p.role)}</td>
            <td>${esc(boss?.full_name || '-')}</td><td>${esc(p.village || '-')}</td>
            <td>${p.active ? t('statusActive') : `<span class="badge warn">${t('statusInactive')}</span>`}</td>
            <td><button class="small" data-toggle="${p.id}" data-active="${p.active}">${p.active ? t('deactivate') : t('activate')}</button>
                <button class="small" data-reset="${p.id}">${t('resetPw')}</button></td></tr>`;
        }).join('')}</tbody>
      </table></div>
    </section>`;

  labelTables(app);
  $('#u-form').onsubmit = async (e) => {
    e.preventDefault();
    try {
      await adminCall({
        action: 'create',
        full_name: $('#u-name').value,
        email: $('#u-email').value,
        phone: $('#u-phone').value,
        password: $('#u-pass').value,
        role: $('#u-role').value,
        supervisor_id: $('#u-boss').value || null,
        village: $('#u-village').value,
      });
      toast(t('userCreated'));
      renderUsers();
    } catch (err) { toast(err.message, true); }
  };

  $('#u-template').onclick = downloadTemplate;
  $('#u-csv').onchange = (e) => {
    const f = e.target.files[0];
    e.target.value = '';
    if (f) readBulkFile(f);
  };

  $('#app').onclick = async (e) => {
    const tg = e.target.closest('button[data-toggle]');
    if (tg) {
      try {
        await adminCall({ action: 'set_active', user_id: tg.dataset.toggle, active: tg.dataset.active !== 'true' });
        toast(t('updated'));
        renderUsers();
      } catch (err) { toast(err.message, true); }
      return;
    }
    const r = e.target.closest('button[data-reset]');
    if (r) {
      const pw = prompt(t('newPwPrompt'));
      if (!pw) return;
      try {
        await adminCall({ action: 'reset_password', user_id: r.dataset.reset, password: pw });
        toast(t('pwChanged'));
      } catch (err) { toast(err.message, true); }
    }
  };
}

/* ---------- bulk import (CSV) ---------- */
// Columns: full_name, email, phone, role, reports_to_email, village, password
const CSV_HEADERS = ['full_name', 'email', 'phone', 'role', 'reports_to_email', 'village', 'password'];
let bulk = { rows: [], results: [] };

function downloadTemplate() {
  const lines = [
    CSV_HEADERS.join(','),
    'Ramesh Patil,ramesh.patil@example.com,9876543210,worker,supervisor1@example.com,Shirpur,',
    'Sunita Jadhav,supervisor1@example.com,9123456780,supervisor,mainsup1@example.com,Shirpur,',
    'Arjun Kale,mainsup1@example.com,9000000001,main_supervisor,,Pune,',
  ];
  downloadBlob('bulk-users-template.csv', lines.join('\n'), 'text/csv');
}

function downloadBlob(name, text, type) {
  const blob = new Blob(['﻿' + text], { type: type + ';charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

// Small CSV reader that handles quoted fields and commas inside quotes.
function parseCSV(text) {
  const rows = [];
  let row = [], field = '', quoted = false;
  text = text.replace(/^﻿/, '');
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"') { if (text[i + 1] === '"') { field += '"'; i++; } else quoted = false; }
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); rows.push(row); row = []; field = '';
    } else field += c;
  }
  if (field.length || row.length) { row.push(field); rows.push(row); }
  return rows.filter((r) => r.some((x) => x.trim() !== ''));
}

function cleanPhone(p) {
  let d = String(p || '').replace(/\D/g, '');
  if (d.length === 12 && d.startsWith('91')) d = d.slice(2);
  if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
  return d;
}

function readBulkFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    const rows = parseCSV(String(reader.result || ''));
    if (rows.length < 2) return toast(t('noRowsCsv'), true);
    const header = rows[0].map((h) => h.trim().toLowerCase());
    if (!header.includes('full_name') || !header.includes('email') || !header.includes('phone')) {
      return toast(t('csvBad'), true);
    }
    const objs = rows.slice(1).map((r) => Object.fromEntries(header.map((h, i) => [h, (r[i] || '').trim()])));
    bulk = { rows: checkBulkRows(objs), results: [] };
    renderBulkPreview();
  };
  reader.onerror = () => toast(t('csvBad'), true);
  reader.readAsText(file);
}

// Check every row before anything is created.
function checkBulkRows(objs) {
  const seen = new Set();
  const knownEmails = new Set(allProfiles.map((p) => p.email));
  const fileEmails = new Set(objs.map((o) => o.email.toLowerCase()).filter(Boolean));
  return objs.map((o, idx) => {
    const clean = {
      full_name: o.full_name.trim(),
      email: o.email.trim().toLowerCase(),
      phone: cleanPhone(o.phone),
      role: (o.role || 'worker').trim().toLowerCase(),
      reports_to: (o.reports_to_email || '').trim().toLowerCase(),
      village: (o.village || '').trim(),
      password: (o.password || '').trim(),
    };
    const errors = [];
    if (!clean.full_name) errors.push(t('errName'));
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email)) errors.push(t('errEmail'));
    else if (seen.has(clean.email)) errors.push(t('errEmailDup'));
    else if (knownEmails.has(clean.email)) errors.push(t('errExisting'));
    seen.add(clean.email);
    if (!/^\d{10}$/.test(clean.phone)) errors.push(t('errPhone'));
    if (!ROLES.includes(clean.role)) errors.push(t('errRole'));
    else if (me.role !== 'admin' && clean.role === 'admin') errors.push(t('errRole'));
    if (clean.reports_to && !knownEmails.has(clean.reports_to) && !fileEmails.has(clean.reports_to)) errors.push(t('errBoss'));
    if (clean.password && clean.password.length < 8) errors.push(t('passwordMin'));
    return { line: idx + 2, clean, errors };
  });
}

function renderBulkPreview() {
  const box = $('#u-preview');
  const ok = bulk.rows.filter((r) => !r.errors.length).length;
  box.innerHTML = `
    <div class="tablewrap"><table class="list">
      <thead><tr><th>${t('colRow')}</th><th>${t('colName')}</th><th>${t('colEmail')}</th><th>${t('colPhone')}</th>
        <th>${t('colRole')}</th><th>${t('colReports')}</th><th>${t('colCheck')}</th></tr></thead>
      <tbody>${bulk.rows.map((r) => `
        <tr><td>${r.line}</td><td>${esc(r.clean.full_name)}</td><td>${esc(r.clean.email)}</td><td>${esc(r.clean.phone)}</td>
        <td>${esc(r.clean.role)}</td><td>${esc(r.clean.reports_to || '-')}</td>
        <td>${r.errors.length ? `<span class="badge warn">${r.errors.map(esc).join('; ')}</span>` : `<span class="badge ok">${t('okCheck')}</span>`}</td></tr>`).join('')}
      </tbody></table></div>
    <div class="row wrap">
      <button class="primary big" id="u-run" ${ok ? '' : 'disabled'}>${t('importBtn', { n: ok })}</button>
      <span class="hint" id="u-progress"></span>
    </div>`;
  $('#u-run').onclick = runBulkImport;
  labelTables(box);
}

async function runBulkImport() {
  const valid = bulk.rows.filter((r) => !r.errors.length);
  // Create main supervisors first, then supervisors, then workers.
  valid.sort((a, b) => ROLE_RANK[a.clean.role] - ROLE_RANK[b.clean.role]);
  const idByEmail = Object.fromEntries(allProfiles.map((p) => [p.email, p.id]));
  const results = [];
  const btn = $('#u-run');
  btn.disabled = true;

  for (let i = 0; i < valid.length; i++) {
    const row = valid[i];
    const c = row.clean;
    $('#u-progress').textContent = t('importing', { i: i + 1, n: valid.length });
    const supervisor_id = c.reports_to ? idByEmail[c.reports_to] : null;
    if (c.reports_to && !supervisor_id) {
      results.push({ ...row, ok: false, message: t('errBoss'), generated: '' });
      continue;
    }
    const password = c.password || generatePassword();
    try {
      const res = await adminCall({
        action: 'create', full_name: c.full_name, email: c.email, phone: c.phone, role: c.role,
        supervisor_id, village: c.village, password,
      });
      idByEmail[c.email] = res.id;
      results.push({ ...row, ok: true, message: '', generated: c.password ? '' : password });
    } catch (err) {
      results.push({ ...row, ok: false, message: err.message || t('errCreateFailed'), generated: '' });
    }
  }
  bulk.rows.filter((r) => r.errors.length).forEach((r) => results.push({ ...r, ok: false, message: r.errors.join('; '), generated: '' }));

  const okCount = results.filter((r) => r.ok).length;
  const failCount = results.length - okCount;
  bulk.results = results.sort((a, b) => a.line - b.line);
  $('#u-preview').innerHTML = `
    <p><strong>${t('importDone', { ok: okCount, fail: failCount })}</strong></p>
    <p class="error">${t('resultsWarn')}</p>
    <div class="tablewrap"><table class="list">
      <thead><tr><th>${t('colRow')}</th><th>${t('colName')}</th><th>${t('colEmail')}</th><th>${t('colStatus')}</th></tr></thead>
      <tbody>${bulk.results.map((r) => `
        <tr><td>${r.line}</td><td>${esc(r.clean.full_name)}</td><td>${esc(r.clean.email)}</td>
        <td>${r.ok ? `<span class="badge ok">${t('okCheck')}</span>` : `<span class="badge warn">${esc(r.message)}</span>`}</td></tr>`).join('')}
      </tbody></table></div>
    <div class="row"><button id="u-results">${t('downloadResults')}</button></div>`;
  $('#u-results').onclick = downloadResults;
  labelTables($('#u-preview'));
  renderUsersAfterImport();
}

async function renderUsersAfterImport() {
  const { data } = await sb.from('profiles').select('*').order('full_name');
  allProfiles = data || [];
}

function downloadResults() {
  const esc2 = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const head = ['row', 'full_name', 'email', 'phone', 'role', 'status', 'message', 'generated_password'];
  const lines = [head.join(',')].concat(bulk.results.map((r) => [
    r.line, r.clean.full_name, r.clean.email, r.clean.phone, r.clean.role,
    r.ok ? 'created' : 'failed', r.message, r.generated,
  ].map(esc2).join(',')));
  downloadBlob('bulk-users-results.csv', lines.join('\n'), 'text/csv');
}

function generatePassword() {
  const chars = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const nums = crypto.getRandomValues(new Uint32Array(10));
  return [...nums].map((n) => chars[n % chars.length]).join('');
}

/* ---------------------------- start ---------------------------- */
init();
