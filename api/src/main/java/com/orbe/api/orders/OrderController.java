package com.orbe.api.orders;

import com.orbe.api.orders.Orders.Checkout;
import com.orbe.api.orders.Orders.Dashboard;
import com.orbe.api.orders.Orders.OrderView;
import com.orbe.api.orders.Orders.StatusInput;
import com.orbe.api.orders.Orders.Track;
import com.orbe.api.orders.Orders.TrackView;
import com.orbe.api.web.PageResult;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class OrderController {
    private final OrderService orders;

    public OrderController(OrderService orders) {
        this.orders = orders;
    }

    @PostMapping("/orders")
    @ResponseStatus(HttpStatus.CREATED)
    public OrderView place(@Valid @RequestBody Checkout checkout) {
        return orders.place(checkout);
    }

    @PostMapping("/orders/track")
    public TrackView track(@Valid @RequestBody Track track) {
        return orders.track(track);
    }

    @GetMapping("/admin/dashboard")
    public Dashboard dashboard(@RequestParam(defaultValue = "30") int days) {
        return orders.dashboard(days);
    }

    @GetMapping("/admin/orders")
    public PageResult<OrderView> search(@RequestParam(required = false) OrderStatus status,
                                        @RequestParam(defaultValue = "") String q,
                                        @RequestParam(defaultValue = "0") int page,
                                        @RequestParam(defaultValue = "20") int size) {
        return orders.search(status, q, page, size);
    }

    @GetMapping("/admin/orders/{id}")
    public OrderView order(@PathVariable Long id) {
        return orders.byId(id);
    }

    @PutMapping("/admin/orders/{id}/status")
    public OrderView status(@PathVariable Long id, @Valid @RequestBody StatusInput input) {
        return orders.changeStatus(id, input.status());
    }
}
