export interface paths {
    "/api/health": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 서버 생존 상태 확인 */
        get: operations["HealthController_live"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/health/ready": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** DB 연결 준비 상태 확인 */
        get: operations["HealthController_ready"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/tiers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 낮은 단계부터 티어 목록 조회 */
        get: operations["TiersController_list"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/tiers/players/{id}/history": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 선수의 티어 변경 이력 조회 */
        get: operations["TiersController_history"];
        put?: never;
        /**
         * 관리자가 한 단계 수동 승급 또는 강등
         * @description 목표 티어 코드와 변경 사유를 보내면 현재 티어와 이력을 함께 저장합니다. 누적 전적은 보존됩니다.
         */
        post: operations["TiersController_change"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/login": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 이메일과 비밀번호로 액세스 토큰 발급 */
        post: operations["AuthController_login"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/refresh": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 브라우저 세션을 30일 연장하고 토큰 교체 */
        post: operations["AuthController_refresh"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/logout": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 현재 브라우저의 로그인 세션 종료 */
        post: operations["AuthController_logout"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/register": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 이메일과 비밀번호로 회원가입 */
        post: operations["AuthController_register"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/users/me": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 내 프로필 조회 */
        get: operations["UsersController_profile"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** 내 닉네임 수정 */
        patch: operations["UsersController_update"];
        trace?: never;
    };
    "/api/players": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 회원이 활성 선수 목록 조회
         * @description 경기 입력 화면에서 백·흑 선수를 선택할 때 사용합니다. 이름이 같은 선수는 id로 구별합니다.
         */
        get: operations["PlayersController_list"];
        put?: never;
        /**
         * 관리자가 클럽 선수 등록
         * @description 회원 계정 연결 없이 이름만 입력합니다. 등록한 선수는 다음 랭킹 조회부터 전적 0으로 집계됩니다.
         */
        post: operations["PlayersController_register"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/players/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * 관리자가 선수 숨김
         * @description 활성 선수 목록과 현재 랭킹에서 제외하고 대국 기록과 확정 순위는 보존합니다.
         */
        delete: operations["PlayersController_hide"];
        options?: never;
        head?: never;
        /** 관리자가 선수 이름 수정 */
        patch: operations["PlayersController_rename"];
        trace?: never;
    };
    "/api/matches": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 회원이 경기 기록 조회
         * @description 경기일 내림차순으로 페이지당 10건을 반환합니다. page는 1부터 시작하고 hasMore가 true이면 다음 페이지를 조회합니다.
         */
        get: operations["MatchesController_list"];
        put?: never;
        /**
         * 관리자가 일반 경기 한 판의 결과 입력
         * @description 한 판을 입력할 때 crypto.randomUUID()로 requestId를 한 번 생성해 백·흑 선수 ID, 경기 날짜(YYYY-MM-DD), 결과와 함께 보냅니다. 응답이 끊기면 같은 관리자 계정으로 같은 requestId와 본문을 재전송하세요. 같은 날 같은 두 선수의 다음 판에는 새 requestId를 사용하세요.
         */
        post: operations["MatchesController_record"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/matches/{id}/result": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * 관리자가 일반 경기 결과 정정
         * @description 결과만 보냅니다. 204를 받으면 경기 목록과 랭킹을 다시 조회하세요.
         */
        patch: operations["MatchesController_updateResult"];
        trace?: never;
    };
    "/api/promotion-matches/candidates": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 높은 티어부터 승급 대기자 조회 */
        get: operations["PromotionMatchesController_candidates"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/promotion-matches": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 회원이 저장된 대진 조회
         * @description 최신 추첨순입니다. pending은 진행 중, completed는 결과 입력 완료, cancelled는 취소입니다. 완료된 대진의 matchId는 경기 기록 ID입니다.
         */
        get: operations["PromotionMatchesController_list"];
        put?: never;
        /**
         * 관리자가 승급전 추첨
         * @description 진행 중 대진이 없는 같은 승급 대기 티어 선수가 3명 이상일 때 2명을 무작위로 골라 저장합니다. A와 B는 추첨 순서입니다.
         */
        post: operations["PromotionMatchesController_draw"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/promotion-matches/{id}/result": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 관리자가 승급전 결과 입력
         * @description 실제 백 선수 ID, 날짜, 결과를 보냅니다. 승급전 한 판이 랭킹에 반영되고 티어는 수동으로 변경합니다.
         */
        post: operations["PromotionMatchesController_complete"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/promotion-matches/{id}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 관리자가 불참 대진 취소
         * @description 전적을 추가하지 않고 대진을 종료합니다. 여전히 대기 조건을 만족하는 선수는 다음 추첨에 참여합니다.
         */
        post: operations["PromotionMatchesController_cancel"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rank-snapshots": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 최신 날짜부터 확정 순위 목록 조회 */
        get: operations["RankSnapshotsController_list"];
        put?: never;
        /**
         * 관리자가 오늘의 전체 순위 확정
         * @description 한국 날짜 기준 하루 한 번입니다. 이후 경기 정정은 다음 확정 때 순위 변동에 반영됩니다.
         */
        post: operations["RankSnapshotsController_confirm"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rank-snapshots/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 확정 당시 선수별 순번 조회 */
        get: operations["RankSnapshotsController_detail"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rankings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 활성 선수의 현재 랭킹을 페이지당 10명씩 조회
         * @description 공개 설정이 꺼져 있으면 회원 액세스 토큰이 필요합니다.
         */
        get: operations["RankingsController_findPage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        RankingItemDto: {
            /** @example 1 */
            rank: number;
            /** @description 직전 두 확정 순위의 차이입니다. 양수는 상승, 음수는 하락, 0은 유지, null은 비교 기록 없음입니다. */
            rankChange: number | null;
            /** Format: uuid */
            playerId: string;
            /** @example 김민수 */
            name: string;
            /** @example GOLD_III */
            tierCode: string;
            /** @example 2 */
            wins: number;
            /** @example 1 */
            draws: number;
            /** @example 0 */
            losses: number;
        };
        RankingsPageDto: {
            items: components["schemas"]["RankingItemDto"][];
            /** @example 12 */
            total: number;
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    HealthController_live: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 서버가 요청을 처리할 수 있습니다. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    HealthController_ready: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description DB에 접근할 수 있습니다. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description DB에 접근할 수 없습니다. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    TiersController_list: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        code: string;
                        weight: number;
                        tierGroup: string;
                        isPromotionGate: boolean;
                    }[];
                };
            };
            /** @description 회원 로그인이 필요합니다. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    TiersController_history: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** Format: uuid */
                        id: string;
                        /** Format: uuid */
                        playerId: string;
                        fromTier: string;
                        toTier: string;
                        reason: string;
                        /** Format: uuid */
                        matchId: string | null;
                        /** Format: uuid */
                        changedBy: string;
                        /** Format: date-time */
                        createdAt: string;
                    }[];
                };
            };
            /** @description 회원 로그인이 필요합니다. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    TiersController_change: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    toTier: string;
                    reason: string;
                };
            };
        };
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** Format: uuid */
                        id: string;
                        /** Format: uuid */
                        playerId: string;
                        fromTier: string;
                        toTier: string;
                        reason: string;
                        /** Format: uuid */
                        matchId: string | null;
                        /** Format: uuid */
                        changedBy: string;
                        /** Format: date-time */
                        createdAt: string;
                    };
                };
            };
            /** @description 회원 로그인이 필요합니다. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 관리자 권한이 필요합니다. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 활성 선수 또는 목표 티어가 없습니다. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 현재 단계에 인접한 티어만 지정할 수 있습니다. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    AuthController_login: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * Format: email
                     * @example player@example.com
                     */
                    email: string;
                    /** Format: password */
                    password: string;
                };
            };
        };
        responses: {
            /** @description 15분간 유효한 액세스 JWT를 반환하고 갱신 쿠키를 설정합니다. */
            200: {
                headers: {
                    /** @description 브라우저에 refresh_token을 30일간 저장합니다. Path=/api/auth, HttpOnly, SameSite=Strict이며 운영 환경에서는 Secure가 적용됩니다. */
                    "Set-Cookie"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        accessToken: string;
                    };
                };
            };
            /** @description 로그인 입력값이 올바르지 않습니다. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 이메일 또는 비밀번호가 올바르지 않습니다. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 허용되지 않은 출처에서 보낸 요청입니다. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    AuthController_refresh: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 새 액세스 JWT를 반환하고 이전 갱신 쿠키를 교체합니다. 세션 만료 시각은 이 시점부터 30일 뒤입니다. */
            200: {
                headers: {
                    /** @description 브라우저에 refresh_token을 30일간 저장합니다. Path=/api/auth, HttpOnly, SameSite=Strict이며 운영 환경에서는 Secure가 적용됩니다. */
                    "Set-Cookie"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        accessToken: string;
                    };
                };
            };
            /** @description 세션이 만료되었거나 유효하지 않습니다. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 허용되지 않은 출처에서 보낸 요청입니다. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    AuthController_logout: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 응답 본문은 없습니다. 현재 브라우저의 갱신 세션이 종료되므로 프론트에 보관한 액세스 토큰도 삭제하세요. 이미 발급한 JWT는 만료 시각까지 유효합니다. */
            204: {
                headers: {
                    /** @description refresh_token 쿠키를 만료시킵니다. */
                    "Set-Cookie"?: string;
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 허용되지 않은 출처에서 보낸 요청입니다. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    AuthController_register: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * Format: email
                     * @example player@example.com
                     */
                    email: string;
                    /**
                     * Format: password
                     * @description 8~30자. 공백 없이 특수문자를 1개 이상 포함해야 합니다.
                     */
                    password: string & (string);
                };
            };
        };
        responses: {
            /** @description 계정이 생성되었습니다. 로그인하려면 POST /api/auth/login을 호출하세요. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** Format: uuid */
                        id: string;
                        /**
                         * Format: email
                         * @example player@example.com
                         */
                        email: string;
                    };
                };
            };
            /** @description 가입 입력값이 올바르지 않습니다. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 이미 사용 중인 이메일입니다. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    UsersController_profile: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 가입 후 닉네임을 설정하기 전에는 nickname이 null입니다. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** Format: uuid */
                        id: string;
                        email: string;
                        /**
                         * @description 현재 회원의 클럽 운영 권한입니다.
                         * @enum {string}
                         */
                        role: "admin" | "member";
                        nickname: string | null;
                    };
                };
            };
            /** @description 유효한 회원 인증이 필요합니다. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    UsersController_update: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    nickname: string;
                };
            };
        };
        responses: {
            /** @description 변경된 닉네임을 포함한 내 프로필입니다. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** Format: uuid */
                        id: string;
                        email: string;
                        /**
                         * @description 현재 회원의 클럽 운영 권한입니다.
                         * @enum {string}
                         */
                        role: "admin" | "member";
                        nickname: string | null;
                    };
                };
            };
            /** @description nickname에 앞뒤 공백을 제거한 뒤 한 글자 이상인 문자열만 입력하세요. 추가 필드는 허용되지 않습니다. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 유효한 회원 인증이 필요합니다. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PlayersController_list: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 이름순으로 정렬한 활성 선수 전체입니다. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** Format: uuid */
                        id: string;
                        name: string;
                        tierCode: string;
                    }[];
                };
            };
            /** @description 회원 로그인이 필요합니다. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PlayersController_register: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @example 김민수 */
                    name: string;
                };
            };
        };
        responses: {
            /** @description BRONZE_III 티어의 활성 선수로 등록되었습니다. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** Format: uuid */
                        id: string;
                        name: string;
                        /** @enum {string} */
                        tierCode: "BRONZE_III";
                        /** @enum {string} */
                        status: "active";
                    };
                };
            };
            /** @description 앞뒤 공백을 제거한 뒤 한 글자 이상의 이름을 입력하세요. 추가 필드는 허용되지 않습니다. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 유효한 회원 액세스 토큰이 필요합니다. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 관리자 권한이 필요합니다. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PlayersController_hide: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 선수를 숨겼습니다. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 회원 로그인이 필요합니다. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 관리자 권한이 필요합니다. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 선수가 없거나 이미 숨겨졌습니다. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PlayersController_rename: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @example 김민수 */
                    name: string;
                };
            };
        };
        responses: {
            /** @description 새 이름은 선수 목록과 전적에 반영됩니다. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 선수 ID 또는 이름이 올바르지 않습니다. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 회원 로그인이 필요합니다. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 관리자 권한이 필요합니다. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 선수가 없습니다. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    MatchesController_list: {
        parameters: {
            query?: {
                page?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: {
                            /** Format: uuid */
                            id: string;
                            /** Format: date */
                            playedOn: string;
                            /** Format: uuid */
                            whitePlayerId: string;
                            whiteName: string;
                            /** Format: uuid */
                            blackPlayerId: string;
                            blackName: string;
                            /**
                             * @description A_WIN은 백 승, B_WIN은 흑 승, DRAW는 무승부입니다.
                             * @enum {string}
                             */
                            result: "A_WIN" | "B_WIN" | "DRAW";
                            /** @enum {string} */
                            matchType: "normal" | "promotion";
                        }[];
                        hasMore: boolean;
                    };
                };
            };
            /** @description 페이지는 1 이상 2147483647 이하의 정수입니다. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 회원 로그인이 필요합니다. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    MatchesController_record: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** Format: date */
                    playedOn: string;
                    /** Format: uuid */
                    whitePlayerId: string;
                    /** Format: uuid */
                    blackPlayerId: string;
                    /**
                     * @description A_WIN은 백 승, B_WIN은 흑 승, DRAW는 무승부입니다.
                     * @enum {string}
                     */
                    result: "A_WIN" | "B_WIN" | "DRAW";
                    /**
                     * Format: uuid
                     * @description 한 경기 입력에 발급하고 재시도에 재사용하는 UUID입니다.
                     */
                    requestId: string;
                };
            };
        };
        responses: {
            /** @description 최초 저장과 재전송 모두 201과 최초 저장 당시의 경기 정보를 반환합니다. 현재 결과와 전적은 경기 목록과 랭킹에서 조회하세요. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** Format: date */
                        playedOn: string;
                        /** Format: uuid */
                        whitePlayerId: string;
                        /** Format: uuid */
                        blackPlayerId: string;
                        /**
                         * @description A_WIN은 백 승, B_WIN은 흑 승, DRAW는 무승부입니다.
                         * @enum {string}
                         */
                        result: "A_WIN" | "B_WIN" | "DRAW";
                        /** Format: uuid */
                        id: string;
                        /** @enum {string} */
                        matchType: "normal";
                        /** Format: uuid */
                        recordedBy: string;
                    };
                };
            };
            /** @description 입력 형식이 잘못되었거나 백과 흑이 같은 선수입니다. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 유효한 회원 액세스 토큰이 필요합니다. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 관리자 권한이 필요합니다. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 지정한 선수 중 활성 선수로 조회할 수 없는 선수가 있습니다. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 이미 사용한 requestId의 입력 내용 또는 기록자가 다릅니다. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    MatchesController_updateResult: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * @description A_WIN은 백 승, B_WIN은 흑 승, DRAW는 무승부입니다.
                     * @enum {string}
                     */
                    result: "A_WIN" | "B_WIN" | "DRAW";
                };
            };
        };
        responses: {
            /** @description 기존 경기 결과를 수정했습니다. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 경기 ID 또는 결과 입력이 잘못되었습니다. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 유효한 회원 액세스 토큰이 필요합니다. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 관리자 권한이 필요합니다. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 해당 ID의 일반 경기가 없습니다. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PromotionMatchesController_candidates: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** Format: uuid */
                        id: string;
                        name: string;
                        tierCode: string;
                    }[];
                };
            };
            /** @description 회원 로그인이 필요합니다. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PromotionMatchesController_list: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** Format: uuid */
                        id: string;
                        tierCode: string;
                        /** Format: uuid */
                        playerAId: string;
                        /** Format: uuid */
                        playerBId: string;
                        /** @enum {string} */
                        status: "pending" | "completed" | "cancelled";
                        /** Format: uuid */
                        matchId: string | null;
                        /** Format: date-time */
                        drawnAt: string;
                    }[];
                };
            };
            /** @description 회원 로그인이 필요합니다. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PromotionMatchesController_draw: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    tierCode: string;
                };
            };
        };
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** Format: uuid */
                        id: string;
                        tierCode: string;
                        /** Format: uuid */
                        playerAId: string;
                        /** Format: uuid */
                        playerBId: string;
                        /** @enum {string} */
                        status: "pending" | "completed" | "cancelled";
                        /** Format: uuid */
                        matchId: string | null;
                        /** Format: date-time */
                        drawnAt: string;
                    };
                };
            };
            /** @description 티어 코드를 입력하세요. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 회원 로그인이 필요합니다. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 관리자 권한이 필요합니다. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 승급 대기 티어가 아닙니다. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 추첨 가능한 선수가 부족합니다. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PromotionMatchesController_complete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** Format: date */
                    playedOn: string;
                    /** Format: uuid */
                    whitePlayerId: string;
                    /**
                     * @description A_WIN은 백 승, B_WIN은 흑 승, DRAW는 무승부입니다.
                     * @enum {string}
                     */
                    result: "A_WIN" | "B_WIN" | "DRAW";
                };
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** Format: uuid */
                        id: string;
                        tierCode: string;
                        /** Format: uuid */
                        playerAId: string;
                        /** Format: uuid */
                        playerBId: string;
                        /** @enum {string} */
                        status: "pending" | "completed" | "cancelled";
                        /** Format: uuid */
                        matchId: string | null;
                        /** Format: date-time */
                        drawnAt: string;
                    };
                };
            };
            /** @description 입력값이 잘못되었거나 백 선수가 대진 참가자가 아닙니다. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 회원 로그인이 필요합니다. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 관리자 권한이 필요합니다. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 대진이 없습니다. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 완료되거나 취소된 대진입니다. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    PromotionMatchesController_cancel: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** Format: uuid */
                        id: string;
                        tierCode: string;
                        /** Format: uuid */
                        playerAId: string;
                        /** Format: uuid */
                        playerBId: string;
                        /** @enum {string} */
                        status: "pending" | "completed" | "cancelled";
                        /** Format: uuid */
                        matchId: string | null;
                        /** Format: date-time */
                        drawnAt: string;
                    };
                };
            };
            /** @description 회원 로그인이 필요합니다. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 관리자 권한이 필요합니다. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 대진이 없습니다. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 완료되거나 취소된 대진입니다. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    RankSnapshotsController_list: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** Format: uuid */
                        id: string;
                        /** Format: date */
                        snapshotDate: string;
                    }[];
                };
            };
            /** @description 회원 로그인이 필요합니다. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    RankSnapshotsController_confirm: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** Format: uuid */
                        id: string;
                        /** Format: date */
                        snapshotDate: string;
                    };
                };
            };
            /** @description 회원 로그인이 필요합니다. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 관리자 권한이 필요합니다. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 오늘의 순위가 이미 확정되었습니다. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    RankSnapshotsController_detail: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** Format: uuid */
                        id: string;
                        /** Format: date */
                        snapshotDate: string;
                        entries: {
                            /** Format: uuid */
                            playerId: string;
                            position: number;
                        }[];
                    };
                };
            };
            /** @description 회원 로그인이 필요합니다. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 존재하지 않는 스냅샷입니다. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    RankingsController_findPage: {
        parameters: {
            query?: {
                page?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RankingsPageDto"];
                };
            };
            /** @description 페이지는 1 이상의 정수여야 합니다. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 비공개 랭킹을 조회할 때 유효한 액세스 토큰이 필요합니다. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description 랭킹 공개가 설정되지 않았습니다. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
}
