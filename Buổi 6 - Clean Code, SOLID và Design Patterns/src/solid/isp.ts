interface Printer {
    print(document: string): void;
}

interface Scanner {
    scan(document: string): void;
}

class BasicPrinter implements Printer {
    print(document: string): void {
        console.log(`Printing: ${document}`);
    }
}

class MultiFunctionPrinter implements Printer, Scanner {
    print(document: string): void {
        console.log(`Printing: ${document}`);
    }

    scan(document: string): void {
        console.log(`Scanning: ${document}`);
    }
}

const basicPrinter = new BasicPrinter();

basicPrinter.print("Invoice.pdf");

const multiFunctionPrinter = new MultiFunctionPrinter();

multiFunctionPrinter.print("Report.pdf");
multiFunctionPrinter.scan("Contract.pdf");

export {};