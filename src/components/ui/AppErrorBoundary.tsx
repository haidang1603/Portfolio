import { Component, type ErrorInfo, type ReactNode } from 'react';

interface AppErrorBoundaryProps {
  children: ReactNode;
}

interface AppErrorBoundaryState {
  hasError: boolean;
}

export class AppErrorBoundary extends Component<
  AppErrorBoundaryProps,
  AppErrorBoundaryState
> {
  state: AppErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): AppErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Portfolio runtime error recovered:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#040814] px-4 text-center text-[#F1F5F9]">
          <div className="cyber-glass max-w-md rounded-3xl border border-sky-400/30 p-7">
            <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
              WebGL / UI Recovery
            </p>
            <h1 className="mt-2 font-display text-2xl font-bold text-white">
              Đã khôi phục giao diện an toàn
            </h1>
            <p className="mt-2 text-sm text-slate-300">
              Trình duyệt vừa gặp sự cố đồ họa tạm thời. Nhấn tải lại để tiếp tục.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 rounded-xl bg-gradient-to-r from-sky-400 to-blue-500 px-5 py-2.5 text-sm font-bold text-[#040814]"
            >
              Tải lại trang
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
