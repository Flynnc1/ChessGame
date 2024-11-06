@RestController
@RequestMapping("/api/chess")
public class ChessController {
    @Autowired
    private ChessService chessService;

    @PostMapping("/move")
    public ResponseEntity<?> makeMove(@RequestBody MoveRequest moveRequest) {
        // Validate and make move, return new game state
    }

    @GetMapping("/status")
    public ResponseEntity<?> getStatus() {
        // Return game status, like who's turn it is, etc.
    }
}
