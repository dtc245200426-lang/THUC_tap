import { randomUUID } from "node:crypto";
import { Logger } from "./logger";

const logger = new Logger("DEBUG");

const requestId = randomUUID();

logger.log(
    "INFO",
    "withdrawal.request.received",
    requestId
);

logger.log(
    "DEBUG",
    "balance.validation.successful",
    requestId,
    {
        status: "SUFFICIENT_BALANCE"
    }
);

logger.log(
    "WARN",
    "bank.connection.timeout",
    requestId,
    {
        attempt: 1,
        maxAttempts: 2,
        errorCode: "BANK_TIMEOUT"
    }
);

logger.log(
    "INFO",
    "bank.transfer.completed",
    requestId,
    {
        attempt: 2,
        status: "SUCCESS"
    }
);

logger.log(
    "INFO",
    "account.balance.updated",
    requestId,
    {
        status: "SUCCESS"
    }
);

logger.log(
    "WARN",
    "receipt.email.delivery.failed",
    requestId,
    {
        errorCode: "SMTP_CONNECTION_REFUSED",
        status: "WITHDRAWAL_SUCCESS"
    }
);