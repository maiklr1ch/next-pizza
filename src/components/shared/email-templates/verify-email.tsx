import { FC } from "react";

interface IVerifyEmailTemplate {
    code: string;
}

export const VerifyEmailTemplate: FC<IVerifyEmailTemplate> = ({ code }) => {
    return (
        <div>
            <p>
                Код підтвердження акаунту: <h2>{code}</h2>
            </p>

            <p>
                <b>
                    Перейдіть за <a href={`${process.env.NEXTAUTH_URL}/api/auth/verify?code=${code}`}>цим посиланням</a>
                    , щоб підтвердити свій акаунт
                </b>
            </p>
        </div>
    );
};
