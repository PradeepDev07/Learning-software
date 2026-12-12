class Notification:
    def __init__(self, recipient): self.recipient = recipient
    def send(self, message):
        # Shared contract; subclasses provide the channel-specific implementation.
        raise NotImplementedError
class EmailNotification(Notification):
    def send(self, message): return f"Email to {self.recipient}: {message}"
class SmsNotification(Notification):
    def send(self, message): return f"SMS to {self.recipient}: {message}"
def notify_all(channels, message):
    # Polymorphism: one call works with different concrete notification types.
    for channel in channels: print(channel.send(message))
if __name__ == "__main__":
    notify_all([EmailNotification("a@example.com"), SmsNotification("+919876543210")], "Shipped")
