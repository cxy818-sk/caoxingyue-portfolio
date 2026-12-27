import {
  IconChat,
  IconMail,
  IconPhone,
  IconCamera,
  IconWeibo,
  IconDoc,
  IconArrowUp,
} from "./icons.jsx";

const dockItems = [
  { id: "wechat", label: "微信", tint: "#34d399", icon: IconChat, href: "https://weixin.qq.com" },
  { id: "mail", label: "邮箱", tint: "#8fa0ff", icon: IconMail, href: "mailto:3362675311@qq.com" },
  { id: "tel", label: "电话", tint: "#63e2d6", icon: IconPhone, href: "tel:15040005129" },
  { id: "xhs", label: "小红书", tint: "#ff6b81", icon: IconCamera, href: "#contact" },
  { id: "weibo", label: "微博", tint: "#ffb020", icon: IconWeibo, href: "#contact" },
  { id: "resume", label: "作品集", tint: "#e9ecf2", icon: IconDoc, href: "#contact" },
  { id: "top", label: "回到顶部", tint: "#9ca3af", icon: IconArrowUp, href: "#top" },
];

export default function Dock() {
  return (
    <div className="dock-wrap">
      <div className="dock">
        {dockItems.map((item) => {
          const Icon = item.icon;
          return (
            <a
              className="dock-item"
              href={item.href}
              key={item.id}
              style={{ "--tint": item.tint }}
              aria-label={item.label}
            >
              <span className="dock-tip">{item.label}</span>
              <span className="dock-icon">
                <Icon width="26" height="26" />
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
