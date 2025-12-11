namespace StretcherServiceApp.Models
{
    public class TransportRecord
    {
        public int Id { get; set; }

        // Transport Info
        public string? PickUpNumber { get; set; }
        public DateTime? Date { get; set; }
        public string? VehicleUser { get; set; }
        public string? Department { get; set; }
        public string? Passenger { get; set; }

        // Work Details
        public string? WorkLocation { get; set; }
        public string? PhoneNumber { get; set; }

        // Trip Duration
        public DateTime? DepartureDate { get; set; }
        public DateTime? ReturnDate { get; set; }
        public string? DepartureTime { get; set; }
        public string? ReturnTime { get; set; }

        // Notes
        public string? Note { get; set; }
    }
}
