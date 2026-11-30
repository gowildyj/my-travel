import { useContext } from "react";
import { AppVersionContext } from "../layout/appVersionContext";

const messages = {
    current: "최신 버전을 사용하고 있어요.",
    available: "새로운 버전이 있어요.",
    offline: "오프라인 상태예요. 연결 후 다시 확인해 주세요.",
    error: "버전을 확인할 수 없어요. 잠시 후 다시 시도해 주세요.",
    development: "배포용 빌드에서 버전을 확인할 수 있어요.",
};

const dateFormat = new Intl.DateTimeFormat("ko-KR", {
    dateStyle: "medium",
    timeStyle: "medium",
});

export function AppVersionSettings() {
    const update = useContext(AppVersionContext);
    if (!update) return null;
    const { version, lastCheckedAt, checking, manualResult, available } =
        update;

    return (
        <section
            className="management-group app-version-settings"
            aria-labelledby="app-version-title"
        >
            <h2 id="app-version-title">앱 버전 및 업데이트</h2>
            <dl>
                <div>
                    <dt>현재 앱 버전</dt>
                    <dd>{version.version}</dd>
                </div>
                <div>
                    <dt>Git 커밋 SHA</dt>
                    <dd>
                        <code>{version.commit}</code>
                    </dd>
                </div>
                <div>
                    <dt>빌드 시간</dt>
                    <dd>
                        <time dateTime={version.builtAt}>
                            {dateFormat.format(new Date(version.builtAt))}
                        </time>
                    </dd>
                </div>
                <div>
                    <dt>마지막 확인 시간</dt>
                    <dd>
                        {lastCheckedAt === null ? (
                            "확인 기록 없음"
                        ) : (
                            <time
                                dateTime={new Date(lastCheckedAt).toISOString()}
                            >
                                {dateFormat.format(lastCheckedAt)}
                            </time>
                        )}
                    </dd>
                </div>
            </dl>
            <div className="app-version-actions">
                <button
                    type="button"
                    className="primary-button"
                    disabled={checking}
                    onClick={update.checkManually}
                >
                    {checking ? "확인 중…" : "업데이트 확인"}
                </button>
                <button
                    type="button"
                    className="text-link"
                    onClick={update.refresh}
                >
                    새로고침
                </button>
            </div>
            <p role="status">
                {manualResult
                    ? messages[manualResult]
                    : available
                      ? messages.available
                      : ""}
            </p>
        </section>
    );
}
