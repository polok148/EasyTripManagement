using System.ComponentModel.DataAnnotations;

namespace Bus_Management_System.Models
{
    public class Payment
    {
        [Key]
        public int PaymentId { get; set; }
       public string PaymentMethod { get; set; }
        
        public string TransactionId { get; set; }

        // Foreign Key
        public int BookingId { get; set; }

        //Navigation property
        public Booking Booking { get; set; }
    }
}
