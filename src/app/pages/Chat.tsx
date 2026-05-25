import { useState, useRef, useEffect } from "react";
import { useSearchParams } from "react-router";
import { 
  Search, 
  MoreVertical, 
  Paperclip, 
  Image as ImageIcon, 
  Send, 
  CheckCheck,
  ChevronLeft,
  Users,
  MessageSquare,
  Bookmark,
  Trash2,
  X,
  User as UserIcon,
  FileText,
  PlayCircle
} from "lucide-react";
import { clsx } from "clsx";

// --- ТИПЫ ДЛЯ ВЛОЖЕНИЙ ---
type AttachmentType = 'image' | 'video' | 'document';

interface Attachment {
  id: string;
  file?: File;
  type: AttachmentType;
  url: string;
  name: string;
}

// --- MOCK ДАННЫЕ ---
const CONTACTS = [
  { id: "me", name: "Избранное (Вы)", isGroup: false, isSelf: true, avatar: "https://images.unsplash.com/photo-1554765345-6ad6a5417cde?w=100&h=100&fit=crop", lastMessage: "Ссылка на презентацию", time: "10:45", unread: 0 },
  { id: "1", name: "Отдел Маркетинга", isGroup: true, avatar: "https://images.unsplash.com/photo-1716703742354-c3c45ecc3b27?w=100&h=100&fit=crop", lastMessage: "Презентация готова к отправке", time: "10:45", unread: 3 },
  { id: "2", name: "Анна Лебедева", isGroup: false, avatar: "https://images.unsplash.com/photo-1649589244330-09ca58e4fa64?w=100&h=100&fit=crop", lastMessage: "Спасибо за помощь с документами!", time: "Вчера", unread: 0, online: true },
  { id: "3", name: "Иван Макаров", isGroup: false, avatar: "https://images.unsplash.com/photo-1554765345-6ad6a5417cde?w=100&h=100&fit=crop", lastMessage: "Отправил пулл-реквест на проверку", time: "Вчера", unread: 0, online: false },
];

const INITIAL_MESSAGES_MAP: Record<string, any[]> = {
  "me": [
    { id: "m1", senderId: "me", text: "Заметки для себя. Не забыть проверить отчеты.", time: "09:00" },
    { id: "m2", senderId: "me", text: "Ссылка на презентацию", time: "10:45" }
  ],
  "1": [
    { id: "m3", senderId: "2", text: "Всем привет! Как идут дела с новым проектом?", time: "10:30" },
    { 
      id: "m4", senderId: "3", text: "Смотрите, какие варианты дизайна у нас есть:", time: "10:34",
      attachments: [
        { id: "a1", type: "image", url: "https://images.unsplash.com/photo-1554765345-6ad6a5417cde?w=500&h=300&fit=crop", name: "v1.jpg" },
        { id: "a2", type: "image", url: "https://images.unsplash.com/photo-1649589244330-09ca58e4fa64?w=500&h=300&fit=crop", name: "v2.jpg" }
      ] 
    },
    { id: "m5", senderId: "me", text: `Отлично, презентация готова к отправке 123`, time: "10:45" },
  ]
};

export function Chat() {
  const [searchParams] = useSearchParams();
  const defaultUser = searchParams.get("user");
  const [selectedChatId, setSelectedChatId] = useState<string | null>(defaultUser || null);
  
  const [messagesMap, setMessagesMap] = useState<Record<string, any[]>>(INITIAL_MESSAGES_MAP);
  const [messageText, setMessageText] = useState("");
  
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [mediaPreviewModal, setMediaPreviewModal] = useState<{url: string, type: AttachmentType} | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [isMessageSearchOpen, setIsMessageSearchOpen] = useState(false);
  const [messageSearchQuery, setMessageSearchQuery] = useState("");
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const currentMessages = selectedChatId ? (messagesMap[selectedChatId] || []) : [];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [selectedChatId, currentMessages]);

  const filteredContacts = CONTACTS.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedContact = CONTACTS.find(c => c.id === selectedChatId) || (selectedChatId ? {
    id: selectedChatId, name: "Новый чат", isGroup: false, time: "", unread: 0,
    avatar: "https://images.unsplash.com/photo-1554765345-6ad6a5417cde?w=100&h=100&fit=crop"
  } : null);

  const filteredMessages = currentMessages.filter(m => 
    m.text?.toLowerCase().includes(messageSearchQuery.toLowerCase())
  );

  const handleFileClick = () => {
    if (fileInputRef.current) fileInputRef.current.click();
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const filesArray = Array.from(e.target.files);
      
      const newAttachments: Attachment[] = filesArray.map(file => {
        let type: AttachmentType = 'document';
        if (file.type.startsWith('image/')) type = 'image';
        if (file.type.startsWith('video/')) type = 'video';

        return {
          id: `att_${Date.now()}_${Math.random()}`,
          file,
          type,
          url: URL.createObjectURL(file),
          name: file.name
        };
      });

      setAttachments(prev => [...prev, ...newAttachments]);
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeAttachment = (idToRemove: string) => {
    setAttachments(prev => prev.filter(att => att.id !== idToRemove));
  };

  const handleSendMessage = () => {
    if (!messageText.trim() && attachments.length === 0) return;
    if (!selectedChatId) return;
    
    const newMessage = {
      id: `msg_${Date.now()}`,
      senderId: "me",
      text: messageText.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      attachments: attachments.length > 0 ? attachments : undefined
    };

    setMessagesMap(prev => ({
      ...prev,
      [selectedChatId]: [...(prev[selectedChatId] || []), newMessage]
    }));
    
    setMessageText("");
    setAttachments([]);
  };

  return (
    <div className="flex-1 flex flex-col space-y-6 pb-10 w-full mx-auto relative min-h-0" onClick={() => setActiveMenuId(null)}>
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Мессенджер</h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-1">Быстрое общение с коллегами и рабочими группами</p>
        </div>
      </div>

      {/* ИДЕАЛЬНЫЙ ФИКС: Обертка, которая жестко держит высоту и не дает чату разрастаться */}
      <div className="flex-1 relative min-h-[500px]">
        <div className="absolute inset-0 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-row">
          
          {/* Sidebar - Contacts List */}
          <div className={clsx(
            "flex flex-col h-full w-full md:w-80 lg:w-[360px] border-r border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50 transition-all duration-300 shrink-0",
            selectedChatId ? "hidden md:flex" : "flex"
          )}>
            <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between shrink-0">
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Диалоги</h2>
              <div className="relative">
                <button 
                  onClick={(e) => { e.stopPropagation(); setActiveMenuId(activeMenuId === 'chat-main' ? null : 'chat-main'); }}
                  className="p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer"
                >
                  <MoreVertical className="w-5 h-5" />
                </button>
                {activeMenuId === 'chat-main' && (
                  <div className="absolute right-0 mt-1 w-48 bg-white dark:bg-zinc-800 rounded-xl shadow-lg border border-zinc-200 dark:border-zinc-700 z-50 py-1" onClick={e => e.stopPropagation()}>
                    <button className="w-full text-left px-4 py-2 text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors">Создать группу</button>
                    <button className="w-full text-left px-4 py-2 text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors">Отметить все прочитанными</button>
                  </div>
                )}
              </div>
            </div>
            
            <div className="p-4 border-b border-zinc-100 dark:border-zinc-800/50 shrink-0">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Поиск..." 
                  className="w-full pl-9 pr-4 py-2.5 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-zinc-900 dark:text-zinc-50"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-1 min-h-0 scrollbar-hide">
              {filteredContacts.length > 0 ? filteredContacts.map((contact) => (
                <button
                  key={contact.id}
                  onClick={() => setSelectedChatId(contact.id)}
                  className={clsx(
                    "w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 text-left cursor-pointer",
                    selectedChatId === contact.id ? "bg-blue-50 dark:bg-blue-500/10" : "hover:bg-zinc-100 dark:hover:bg-zinc-800/50"
                  )}
                >
                  <div className="relative shrink-0">
                    {contact.isSelf ? (
                      <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center">
                        <Bookmark className="w-6 h-6" />
                      </div>
                    ) : (
                      <img src={contact.avatar} alt={contact.name} className="w-12 h-12 rounded-full object-cover" />
                    )}
                    {contact.online && <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white dark:border-zinc-900 rounded-full" />}
                    {contact.isGroup && (
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center border border-white dark:border-zinc-900">
                        <Users className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-sm text-zinc-900 dark:text-zinc-50 truncate">{contact.name}</span>
                      <span className="text-xs text-zinc-500 dark:text-zinc-400 whitespace-nowrap ml-2">{contact.time}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs text-zinc-500 dark:text-zinc-400 truncate">{contact.lastMessage}</span>
                      {contact.unread > 0 && (
                        <span className="w-5 h-5 flex items-center justify-center bg-blue-500 text-white text-[10px] font-bold rounded-full shrink-0">
                          {contact.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              )) : (
                <div className="text-center py-4 text-sm text-zinc-500 dark:text-zinc-400">Контакты не найдены</div>
              )}
            </div>
          </div>

          {/* Main Chat Area */}
          <div className={clsx("flex-1 flex flex-col min-w-0 bg-white dark:bg-zinc-900 overflow-hidden", !selectedChatId ? "hidden md:flex" : "flex")}>
            {selectedContact ? (
              <>
                {/* Chat Header */}
                <div className="h-[72px] border-b border-zinc-200 dark:border-zinc-800 flex items-center px-6 justify-between bg-white dark:bg-zinc-900 shrink-0 z-10">
                  <div className="flex items-center gap-4 min-w-0">
                    <button 
                      onClick={() => setSelectedChatId(null)}
                      className="md:hidden p-2 -ml-2 rounded-lg text-zinc-500 hover:bg-zinc-200 dark:hover:bg-zinc-800 cursor-pointer transition-colors shrink-0"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    
                    {selectedContact.isSelf ? (
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center shrink-0">
                        <Bookmark className="w-5 h-5" />
                      </div>
                    ) : (
                      <img src={selectedContact.avatar} alt={selectedContact.name} className="w-10 h-10 rounded-full object-cover shrink-0" />
                    )}
                    
                    <div className="overflow-hidden">
                      <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 text-base leading-tight truncate">{selectedContact.name}</h3>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 truncate">
                        {selectedContact.isGroup ? "3 участника" : selectedContact.isSelf ? "Заметки для себя" : selectedContact.online ? "В сети" : "Был(а) недавно"}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-2 shrink-0 relative">
                    <button onClick={() => setIsMessageSearchOpen(!isMessageSearchOpen)} className={clsx("p-2 rounded-xl transition-colors cursor-pointer", isMessageSearchOpen ? "text-blue-600 bg-blue-50 dark:bg-blue-500/10" : "text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800")}>
                      <Search className="w-5 h-5" />
                    </button>
                    <div className="relative">
                      <button onClick={(e) => { e.stopPropagation(); setActiveMenuId(activeMenuId === 'chat-header' ? null : 'chat-header'); }} className="p-2 rounded-xl text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                      {activeMenuId === 'chat-header' && (
                        <div className="absolute right-0 top-full mt-1 w-48 bg-white dark:bg-zinc-800 rounded-xl shadow-lg border border-zinc-200 dark:border-zinc-700 z-50 py-1" onClick={e => e.stopPropagation()}>
                          <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors"><UserIcon className="w-4 h-4" /> Профиль</button>
                          <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"><Trash2 className="w-4 h-4" /> Очистить чат</button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* In-Chat Search */}
                {isMessageSearchOpen && (
                  <div className="p-3 bg-zinc-50 dark:bg-zinc-800 border-b border-zinc-200 dark:border-zinc-700 flex items-center gap-2 shrink-0">
                    <div className="relative flex-1">
                      <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                      <input autoFocus type="text" value={messageSearchQuery} onChange={e => setMessageSearchQuery(e.target.value)} placeholder="Поиск по сообщениям..." className="w-full pl-9 pr-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:outline-none focus:border-blue-500" />
                    </div>
                    <button onClick={() => { setIsMessageSearchOpen(false); setMessageSearchQuery(""); }} className="p-2 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 dark:hover:text-zinc-50 dark:hover:bg-zinc-800 rounded-xl cursor-pointer">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                )}

                {/* Chat Messages */}
                <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3 bg-zinc-50/50 dark:bg-zinc-950/20 min-h-0 scrollbar-hide">
                  <div className="text-center my-4">
                    <span className="text-xs font-medium px-3 py-1 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-full text-zinc-500 dark:text-zinc-400 shadow-sm">Сегодня</span>
                  </div>
                  
                  {filteredMessages.length > 0 ? filteredMessages.map((msg, index) => {
                    const isMe = msg.senderId === "me" || selectedContact.isSelf;
                    const sender = CONTACTS.find(c => c.id === msg.senderId);
                    
                    const prevMsg = filteredMessages[index - 1];
                    const showAvatar = !isMe && selectedContact.isGroup && (!prevMsg || prevMsg.senderId !== msg.senderId);
                    
                    // Разделяем вложения на медиа и документы для красивой сетки
                    const mediaAttachments = msg.attachments?.filter((a: Attachment) => a.type === 'image' || a.type === 'video') || [];
                    const docAttachments = msg.attachments?.filter((a: Attachment) => a.type === 'document') || [];

                    return (
                      <div key={msg.id} className={clsx("flex gap-2 max-w-[85%] md:max-w-[75%]", isMe ? "ml-auto flex-row-reverse" : "mr-auto")}>
                        {!isMe && selectedContact.isGroup && (
                          <div className="w-8 shrink-0 flex items-end mb-1 hidden sm:block">
                             {showAvatar && <img src={sender?.avatar} alt={sender?.name} className="w-8 h-8 rounded-full object-cover" />}
                          </div>
                        )}
                        
                        <div className={clsx("flex flex-col min-w-0 max-w-full", isMe ? "items-end" : "items-start")}>
                          {showAvatar && <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 mb-1 ml-1">{sender?.name}</span>}
                          
                          <div className={clsx(
                            "rounded-2xl px-3 py-2 shadow-sm relative group text-[14px] min-w-0 max-w-full",
                            isMe ? "bg-blue-600 text-white rounded-br-sm" : "bg-white dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 text-zinc-900 dark:text-zinc-50 rounded-bl-sm"
                          )}>
                            
                            {/* СЕТКА ДЛЯ КАРТИНОК И ВИДЕО */}
                            {mediaAttachments.length > 0 && (
                              <div className={clsx(
                                "grid gap-1 mb-2 -mx-3 -mt-2 overflow-hidden",
                                mediaAttachments.length === 1 ? "grid-cols-1 rounded-t-2xl" : "grid-cols-2 rounded-t-2xl"
                              )}>
                                {mediaAttachments.map((att: Attachment) => (
                                  <div 
                                    key={att.id} 
                                    onClick={() => setMediaPreviewModal({ url: att.url, type: att.type })}
                                    className="relative cursor-pointer hover:opacity-90 transition-opacity bg-black/10"
                                  >
                                    {att.type === 'image' ? (
                                      <img src={att.url} className={clsx("w-full object-cover", mediaAttachments.length === 1 ? "max-h-64" : "aspect-square")} alt="Attachment" />
                                    ) : (
                                      <div className="relative w-full h-full">
                                        <video src={att.url} className={clsx("w-full object-cover", mediaAttachments.length === 1 ? "max-h-64" : "aspect-square")} />
                                        <PlayCircle className="w-10 h-10 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 drop-shadow-md" />
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            )}

                            {/* СПИСОК ДОКУМЕНТОВ */}
                            {docAttachments.length > 0 && (
                              <div className="flex flex-col gap-1 mb-2">
                                {docAttachments.map((att: Attachment) => (
                                  <div key={att.id} className={clsx("flex items-center gap-2 p-2 rounded-xl", isMe ? "bg-blue-700/50 text-white" : "bg-zinc-100 dark:bg-zinc-700 text-zinc-900 dark:text-zinc-50")}>
                                    <FileText className="w-5 h-5 shrink-0" />
                                    <span className="text-sm font-medium truncate">{att.name}</span>
                                  </div>
                                ))}
                              </div>
                            )}
                            
                            {/* ТЕКСТ СООБЩЕНИЯ И ВРЕМЯ (Фикс для длинных слов без пробелов) */}
                            <div className="flex flex-wrap items-end gap-x-3 gap-y-1 min-w-0">
                               {msg.text && <span className="leading-relaxed whitespace-pre-wrap break-words break-all flex-1 min-w-0">{msg.text}</span>}
                               
                               <div className={clsx(
                                 "flex items-center gap-1 text-[10px] shrink-0 float-right pt-2 ml-auto",
                                 isMe ? "text-blue-200" : "text-zinc-400 dark:text-zinc-500"
                               )}>
                                 <span>{msg.time}</span>
                                 {isMe && <CheckCheck className={clsx("w-3.5 h-3.5", isMe ? "text-blue-200" : "text-blue-500")} />}
                               </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  }) : (
                     <div className="text-center py-10 text-zinc-500 dark:text-zinc-400">{messageSearchQuery ? "Сообщения не найдены" : "Нет сообщений. Напишите первым!"}</div>
                  )}
                  <div ref={messagesEndRef} className="h-1" />
                </div>

                {/* Chat Input Area */}
                <div className="p-3 md:p-4 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shrink-0">
                  
                  {/* Панель превью выбранных файлов перед отправкой */}
                  {attachments.length > 0 && (
                    <div className="mb-3 flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide border-b border-zinc-100 dark:border-zinc-800/50">
                      {attachments.map(att => (
                        <div key={att.id} className="relative shrink-0 border border-zinc-200 dark:border-zinc-700 rounded-xl bg-zinc-50 dark:bg-zinc-800 p-1 flex flex-col items-center justify-center w-16 h-16 group mt-2 mr-2">
                          {att.type === 'image' && <img src={att.url} className="w-full h-full object-cover rounded-lg" alt="Preview"/>}
                          {att.type === 'video' && <div className="relative w-full h-full"><video src={att.url} className="w-full h-full object-cover rounded-lg opacity-70" /><PlayCircle className="w-6 h-6 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" /></div>}
                          {att.type === 'document' && <FileText className="w-6 h-6 text-blue-500" />}
                          
                          <button 
                            onClick={() => removeAttachment(att.id)} 
                            className="absolute -top-2 -right-2 bg-white dark:bg-zinc-700 text-zinc-500 rounded-full shadow-md hover:text-red-500 cursor-pointer border border-zinc-200 dark:border-zinc-600 z-10 p-0.5"
                          >
                            <X className="w-3 h-3"/>
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex items-end gap-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-2xl p-2 focus-within:ring-2 focus-within:ring-blue-500/50 focus-within:border-blue-500 transition-all shadow-sm">
                    
                    <input type="file" ref={fileInputRef} onChange={handleFileSelect} className="hidden" multiple />

                    <button type="button" onClick={handleFileClick} className="p-2.5 text-zinc-400 hover:bg-zinc-200 hover:text-zinc-700 dark:hover:bg-zinc-700 dark:hover:text-zinc-300 rounded-xl transition-colors shrink-0 cursor-pointer">
                      <Paperclip className="w-5 h-5" />
                    </button>
                    <button type="button" onClick={handleFileClick} className="p-2.5 text-zinc-400 hover:bg-zinc-200 hover:text-zinc-700 dark:hover:bg-zinc-700 dark:hover:text-zinc-300 rounded-xl transition-colors shrink-0 cursor-pointer hidden sm:block">
                      <ImageIcon className="w-5 h-5" />
                    </button>
                    
                    <textarea 
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage();
                        }
                      }}
                      placeholder="Написать сообщение..." 
                      className="flex-1 max-h-32 min-h-[44px] resize-none bg-transparent border-none focus:outline-none focus:ring-0 text-sm py-3 text-zinc-900 dark:text-zinc-50 w-full"
                      rows={1}
                    />
                    
                    <button 
                      onClick={handleSendMessage}
                      className={clsx(
                        "p-3 rounded-xl transition-all duration-200 shrink-0 cursor-pointer shadow-sm",
                        (messageText.trim().length > 0 || attachments.length > 0)
                          ? "bg-blue-600 text-white hover:bg-blue-700 hover:shadow-blue-500/25" 
                          : "bg-zinc-200 dark:bg-zinc-700/50 text-zinc-400 cursor-not-allowed"
                      )}
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              /* ИДЕАЛЬНОЕ ЦЕНТРИРОВАНИЕ ПУСТОГО СОСТОЯНИЯ */
              <div className="flex-1 flex flex-col items-center justify-center text-zinc-500 dark:text-zinc-400 p-6 text-center bg-zinc-50/50 dark:bg-zinc-950/20">
                <div className="w-20 h-20 rounded-3xl bg-white dark:bg-zinc-800 shadow-sm border border-zinc-100 dark:border-zinc-700 flex items-center justify-center mb-5">
                  <MessageSquare className="w-10 h-10 text-blue-500/50 dark:text-blue-500/30" />
                </div>
                <p className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">Выберите чат</p>
                <p className="text-sm mt-2 text-zinc-500 dark:text-zinc-400 max-w-[250px] leading-relaxed">
                  Выберите контакт или группу из списка слева, чтобы начать общение
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* МОДАЛКА ПРЕДПРОСМОТРА ФАЙЛОВ (LIGHTBOX) */}
      {mediaPreviewModal && (
        <div 
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setMediaPreviewModal(null)}
        >
          <button 
            onClick={() => setMediaPreviewModal(null)}
            className="absolute top-6 right-6 text-white/70 hover:text-white p-2 rounded-full bg-black/50 hover:bg-black/80 transition-colors z-10 cursor-pointer"
          >
            <X className="w-8 h-8" />
          </button>
          
          <div className="max-w-5xl max-h-[90vh] w-full h-full flex items-center justify-center" onClick={e => e.stopPropagation()}>
            {mediaPreviewModal.type === 'image' ? (
              <img src={mediaPreviewModal.url} className="max-w-full max-h-full object-contain rounded-xl shadow-2xl" alt="Preview" />
            ) : (
              <video src={mediaPreviewModal.url} controls autoPlay className="max-w-full max-h-full object-contain rounded-xl shadow-2xl outline-none" />
            )}
          </div>
        </div>
      )}

    </div>
  );
}