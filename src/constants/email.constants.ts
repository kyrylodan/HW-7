import {EmailTypeEnum} from "../enums/email-type.enum";

export const emailConstants = {
    [EmailTypeEnum.WELLCOME]: {
        subject: "Welcome to our app",
        template: "welcome"

    },
        [EmailTypeEnum.FORGOT_PASSWORD]: {
            subject: "Forgot password",
            template: "forgot-password"
        },
        [EmailTypeEnum.OLD_VISITOR]: {
            subject: "Old visitor",
            template: "old-visit"
        }
};