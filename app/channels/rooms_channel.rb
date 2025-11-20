class RoomsChannel < ApplicationCable::Channel
  def subscribed
    room_id = params[:room_id]
    stream_from "rooms_channel"
  end

  def receive(data)
    # When the front-end sends a message
    Message.create!(
      content: data["content"],
      user_name: data["user_name"],
      chat_room_id: data["room_id"]
    )
  end

  def unsubscribed
    # Any cleanup needed when channel is unsubscribed
  end
end