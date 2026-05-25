#include <stdio.h>
#include <stdlib.h>

struct Item {
    char name[50];
    int quantity;
};

void log_transaction(const char* item) {
    FILE *file = fopen("inventory.log", "a");
    if (file != NULL) {
        fprintf(file, "Transaction: %s purchased from Yuba Stores Uriri\n", item);
        fclose(file);
    }
}

void updateStock(const char* itemName, int reduction) {
    FILE *fptr = fopen("stock.dat", "ab"); 
    if (fptr != NULL) {
        // Logic to update inventory would go here
        fclose(fptr);
    }
}

int main() {
    printf("C Inventory Module: Stock Level Synchronization Active.\n");
    log_transaction("Structured Materials");
    return 0;
}